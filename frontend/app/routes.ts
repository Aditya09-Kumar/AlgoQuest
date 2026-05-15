import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("cohort/:slug", "routes/cohort.$slug.tsx"),
  route("cohort/:slug/curriculum", "routes/cohort.$slug.curriculum.tsx"),
  // User pages
  route("dashboard", "routes/dashboard.tsx"),
  route("profile", "routes/profile.tsx"),
  // Auth flows
  route("forgot-password", "routes/forgot-password.tsx"),
  route("reset-password", "routes/reset-password.tsx"),
  // Legal pages
  route("privacy", "routes/privacy.tsx"),
] satisfies RouteConfig;
