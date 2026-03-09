import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { loginUser } from "@/lib/localAuth";
import { SparklesIcon, MailIcon, LockIcon } from "lucide-react";

/* Decorative background for auth pages — neo-brutalist style */
export function HeatWaveBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {/* Geometric shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/20 border-3 border-foreground rotate-12" />
      <div className="absolute top-1/3 right-16 w-24 h-24 bg-accent/20 border-3 border-foreground -rotate-6" />
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-secondary/30 border-3 border-foreground rotate-45" />
      <div className="absolute bottom-10 right-1/3 w-20 h-20 bg-primary/15 border-3 border-foreground" />
      <div className="absolute top-20 right-1/3 w-16 h-16 bg-accent/15 border-3 border-foreground rotate-12" />
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate("/home", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-73px)] flex items-center justify-center overflow-hidden">
      <HeatWaveBackground />

      <div className="relative z-10 w-full max-w-md mx-auto px-4 py-12">


        <Card className="border-3 border-foreground bg-background shadow-[6px_6px_0px_0px_rgba(18,18,18,1)]">
          <CardHeader className="text-center pb-2">
            <h2 className="text-2xl font-black text-foreground">
              Welcome back
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Sign in to keep capturing your milestones
            </p>
          </CardHeader>

          <CardContent className="pt-4">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <div className="relative">
                  <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <Link
                    to="/signup"
                    className="text-xs text-primary hover:text-primary/80 transition-colors font-bold"
                  >
                    Need an account?
                  </Link>
                </div>
                <div className="relative">
                  <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="pl-10"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, password: e.target.value }))
                    }
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3">
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-primary text-foreground"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 pt-2">
            <div className="relative w-full flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <Button
              variant="outline"
              className="w-full"
              asChild
            >
              <Link to="/signup">Create an account</Link>
            </Button>
          </CardFooter>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Capture your moments, cherish your memories
        </p>
      </div>
    </section>
  );
}
