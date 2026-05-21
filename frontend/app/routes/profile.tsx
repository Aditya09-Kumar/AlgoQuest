"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Container, Section, Button, Card, CardContent, Input } from "~/components/ui";
import { useAuth } from "~/lib/auth";
import { User, Mail, Camera, Loader2, ArrowLeft, Check } from "lucide-react";

export function meta() {
  return [
    { title: "Profile - AlgoUniversity" },
    { name: "description", content: "Manage your profile settings." },
  ];
}

export default function Profile() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/");
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Set initial name value
  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user]);

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated || !user) {
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // Simulate API call - in production, this would update the user
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSaveSuccess(true);
    setIsSaving(false);

    // Hide success message after 3 seconds
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-1 border-b border-border">
        <Container>
          <div className="py-6 flex items-center justify-between">
            <Link to="/">
              <img src="/AlgoU_yc_white.png" alt="AlgoUniversity" className="h-8" />
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </Container>
      </div>

      {/* Profile Content */}
      <Section padding="lg">
        <Container size="sm">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile</h1>
            <p className="text-muted">Manage your account settings.</p>
          </div>

          {/* Profile Card */}
          <Card>
            <CardContent className="p-6">
              {/* Avatar Section */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative mb-4">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-24 h-24 rounded-full border-4 border-surface-2"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-4 border-surface-2">
                      <User className="w-10 h-10 text-primary" />
                    </div>
                  )}
                  <button
                    className="absolute bottom-0 right-0 p-2 bg-surface-2 rounded-full border border-border hover:bg-surface-3 transition-colors"
                    title="Change avatar (coming soon)"
                  >
                    <Camera className="w-4 h-4 text-muted" />
                  </button>
                </div>
                <p className="text-sm text-muted">
                  Avatar changes coming soon
                </p>
              </div>

              {/* Profile Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Success Message */}
                {saveSuccess && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-sm">
                    <Check className="w-4 h-4" />
                    Profile updated successfully!
                  </div>
                )}

                {/* Name Field */}
                <Input
                  label="Full Name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />

                {/* Email Field (Read-only) */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Email
                  </label>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-2 border border-border">
                    <Mail className="w-5 h-5 text-muted" />
                    <span className="text-foreground">{user.email}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted">
                    Email cannot be changed
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full"
                    loading={isSaving}
                    disabled={name === user.name}
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>

              {/* Divider */}
              <div className="my-8 border-t border-border" />

              {/* Account Info */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Account Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5">
                    <span className="text-muted flex-shrink-0">User ID</span>
                    <span className="text-foreground font-mono text-xs break-all sm:text-right">
                      {user.id}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Account Status</span>
                    <span className="text-green-500">Active</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-8 border-t border-border" />

              {/* Danger Zone */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Danger Zone
                </h3>
                <p className="text-sm text-muted mb-4">
                  Once you delete your account, there is no going back. Please be
                  certain.
                </p>
                <Button
                  variant="outline"
                  className="border-red-500/50 text-red-500 hover:bg-red-500/10"
                  disabled
                >
                  Delete Account (Coming Soon)
                </Button>
              </div>
            </CardContent>
          </Card>
        </Container>
      </Section>
    </div>
  );
}
