// AlgoUniversity Elevate - PM2 Configuration
// Location: /var/www/algoelevate/deploy/ecosystem.config.js
//
// Commands:
//   pm2 start deploy/ecosystem.config.js
//   pm2 restart algoelevate-frontend
//   pm2 stop algoelevate-frontend
//   pm2 logs algoelevate-frontend
//   pm2 save
//   pm2 startup

module.exports = {
  apps: [
    {
      name: "algoelevate-frontend",
      cwd: "/var/www/algoelevate/frontend",
      script: "npm",
      args: "start",
      interpreter: "none",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      // Process management
      instances: 1, // Can increase for clustering
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      // Logging
      log_file: "/var/www/algoelevate/logs/frontend-combined.log",
      out_file: "/var/www/algoelevate/logs/frontend-out.log",
      error_file: "/var/www/algoelevate/logs/frontend-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      merge_logs: true,
      // Restart policy
      exp_backoff_restart_delay: 100,
      max_restarts: 10,
      restart_delay: 1000,
    },
  ],
};
