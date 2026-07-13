import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bot, SendHorizonal, Sparkles, Users } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/chat")({
  component: ChatPage,
  head: () => ({
    meta: [{ title: "Chat | Clarity" }],
  }),
});

const messages = [
  {
    author: "Clarity AI",
    role: "Assistant",
    content: "Your sprint is on track. The design review is complete and engineering is 84% through rollout.",
    accent: "bg-emerald-500/10 text-emerald-700",
  },
  {
    author: "Sarah Chen",
    role: "Product Lead",
    content: "Great. Can you summarize the blockers for tomorrow's launch check-in?",
    accent: "bg-slate-100 text-slate-700",
  },
  {
    author: "Clarity AI",
    role: "Assistant",
    content: "Two blockers remain: final copy approval and a dependency on the billing webhook test pass.",
    accent: "bg-emerald-500/10 text-emerald-700",
  },
];

export const chatRoute = Route;

function ChatPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="rounded-[2rem] border border-border/70 bg-white/85 p-6 shadow-[0_24px_60px_-35px_rgba(15,23,42,0.2)] backdrop-blur-xl">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/10 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Team chat workspace
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground">
              Chat with your team, in context.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Keep conversations next to projects, updates, and launch decisions without leaving the app.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="rounded-3xl border border-border/70 bg-slate-50/80 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Workspace members</div>
                    <div className="text-sm text-muted-foreground">12 active today</div>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-border/70 bg-slate-50/80 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Clarity AI</div>
                    <div className="text-sm text-muted-foreground">Summaries and blockers</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <section className="flex flex-col rounded-[2rem] border border-border/70 bg-white/85 shadow-[0_24px_60px_-35px_rgba(15,23,42,0.2)] backdrop-blur-xl">
            <div className="border-b border-border/70 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Live conversation</p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    Launch planning chat
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-slate-50 px-4 py-2 text-sm text-muted-foreground">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  8 people online
                </div>
              </div>
            </div>

            <CardContent className="flex-1 space-y-5 p-6 sm:p-8">
              {messages.map((message, index) => (
                <div
                  key={`${message.author}-${index}`}
                  className={`rounded-3xl border border-border/70 p-5 ${message.accent}`}
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-11 w-11 border border-border/70 bg-white">
                      <AvatarFallback className="bg-transparent text-sm font-semibold text-foreground">
                        {message.author
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-foreground">{message.author}</div>
                      <div className="text-sm text-muted-foreground">{message.role}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-foreground/90">{message.content}</p>
                </div>
              ))}
            </CardContent>

            <div className="border-t border-border/70 p-4 sm:p-6">
              <div className="flex gap-3 rounded-[1.5rem] border border-border/70 bg-slate-50/80 p-3">
                <Input
                  aria-label="Message input"
                  placeholder="Write a message or ask Clarity AI..."
                  className="h-12 flex-1 rounded-2xl border-0 bg-white shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                />
                <Button className="h-12 rounded-2xl bg-emerald-600 px-5 shadow-lg shadow-emerald-500/20 hover:bg-emerald-500">
                  Send
                  <SendHorizonal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
