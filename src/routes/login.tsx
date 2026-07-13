import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole, Mail, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({
    meta: [{ title: "Log in | Clarity" }],
  }),
});

function LoginPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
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
              Welcome back to Clarity
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              Sign in to keep your work moving.
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-muted-foreground">
              Pick up where you left off, review progress, and stay aligned with your team in one
              calm workspace.
            </p>

            <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
              {[
                ["Secure access", "Encrypted sign-in and team-safe sessions."],
                ["Fast workflows", "Jump back into boards, chat, and planning quickly."],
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
                <LockKeyhole className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                Log in to your account
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Use your work email and password to access your dashboard.
              </p>

              <form className="mt-8 space-y-5">
                <div className="space-y-2">
                  <label htmlFor="login-email" className="text-sm font-medium text-foreground">
                    Work email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@company.com"
                      className="h-12 rounded-2xl border-border/80 pl-11 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="login-password" className="text-sm font-medium text-foreground">
                    Password
                  </label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    className="h-12 rounded-2xl border-border/80 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2 text-muted-foreground">
                    <input type="checkbox" className="h-4 w-4 rounded border-border text-emerald-600" />
                    Remember me
                  </label>
                  <a href="#" className="font-medium text-emerald-700 transition hover:text-emerald-600">
                    Forgot password?
                  </a>
                </div>

                <Button className="h-12 w-full rounded-full bg-emerald-600 shadow-lg shadow-emerald-500/20 hover:bg-emerald-500">
                  Sign in
                </Button>
              </form>

              <div className="mt-8 rounded-3xl border border-border/70 bg-slate-50/80 p-5">
                <p className="text-sm font-medium text-foreground">New here?</p>
                <p className="mt-1 text-sm leading-7 text-muted-foreground">
                  Create an account to start planning projects and using the chat workspace.
                </p>
                <Button asChild variant="outline" className="mt-4 h-11 rounded-full border-emerald-500/20 bg-white px-5 text-emerald-700 hover:bg-emerald-50">
                  <Link to="/signup">Create account</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
