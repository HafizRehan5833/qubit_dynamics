import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { signup } from "@/lib/api";
import { ArrowLeft, CircleCheckBig, Mail, Sparkles, UserRound, LockKeyhole } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({
    meta: [{ title: "Sign up | Clarity" }],
  }),
});

function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(name, email, password);
      // Redirect to login after successful signup
      router.navigate({ to: "/login" });
    } catch (err: any) {
      setError(err.message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/10 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Start your Clarity workspace
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              Create your account in minutes.
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-muted-foreground">
              Set up your workspace, invite teammates, and launch a calmer way to manage work.
            </p>

            <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
              {[
                ["Fast onboarding", "Get from sign-up to first project in minutes."],
                ["Team ready", "Invite collaborators and keep everyone in sync."],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-3xl border border-border/70 bg-white/80 p-5 shadow-sm backdrop-blur-sm"
                >
                  <div className="text-sm font-semibold text-foreground">{title}</div>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden border-border/70 bg-white/85 shadow-[0_24px_60px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <CardContent className="p-6 sm:p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <UserRound className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Start a free trial and access chat, planning, and project boards.
              </p>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                {error && <div className="text-sm font-medium text-red-500 bg-red-50 p-3 rounded-lg">{error}</div>}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="signup-name" className="text-sm font-medium text-foreground">
                      Full name
                    </label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="h-12 rounded-2xl border-border/80 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="signup-company" className="text-sm font-medium text-foreground">
                      Company
                    </label>
                    <Input
                      id="signup-company"
                      type="text"
                      placeholder="Northwind"
                      className="h-12 rounded-2xl border-border/80 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-email" className="text-sm font-medium text-foreground">
                    Work email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 rounded-2xl border-border/80 pl-11 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-password" className="text-sm font-medium text-foreground">
                    Password
                  </label>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 rounded-2xl border-border/80 pl-11 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input type="checkbox" className="mt-1 h-4 w-4 rounded border-border text-emerald-600" />
                  <span>
                    I agree to the terms and understand my workspace will be set up with project
                    management and chat features.
                  </span>
                </label>

                <Button type="submit" disabled={loading} className="h-12 w-full rounded-full bg-emerald-600 shadow-lg shadow-emerald-500/20 hover:bg-emerald-500">
                  {loading ? "Creating..." : "Create account"}
                </Button>
              </form>

              <div className="mt-8 rounded-3xl border border-border/70 bg-slate-50/80 p-5">
                <p className="text-sm font-medium text-foreground">Already have an account?</p>
                <p className="mt-1 text-sm leading-7 text-muted-foreground">
                  Sign in to continue to your workspace and chat.
                </p>
                <Button asChild variant="outline" className="mt-4 h-11 rounded-full border-emerald-500/20 bg-white px-5 text-emerald-700 hover:bg-emerald-50">
                  <Link to="/login">Log in</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
