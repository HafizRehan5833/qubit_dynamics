import { createFileRoute, Link } from "@tanstack/react-router";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Clock3,
  Globe,
  Layout,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const companyLogos = ["Northwind", "Atlas", "Pioneer", "Monarch", "Helio"];

const heroStats = [
  { label: "teams onboarded", value: 128, suffix: "+" },
  { label: "cycle time reduction", value: 42, suffix: "%" },
  { label: "launch readiness", value: 99, suffix: "%" },
];

const featureCards = [
  {
    icon: Layout,
    title: "Simple task boards",
    description: "Organize work with drag-and-drop boards that stay out of the way.",
  },
  {
    icon: Zap,
    title: "Fast prioritization",
    description: "Focus on what matters today with clear priorities and due dates.",
  },
  {
    icon: Users,
    title: "Team collaboration",
    description: "Comment, assign, and mention teammates to keep everyone aligned.",
  },
  {
    icon: BarChart3,
    title: "Clear progress",
    description: "See project health at a glance with lightweight progress tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    description: "Your data is encrypted and only visible to people you invite.",
  },
  {
    icon: Check,
    title: "Zero setup",
    description: "Create a project in seconds and invite your team with one link.",
  },
];

const workflowSteps = [
  {
    step: "01",
    icon: Sparkles,
    title: "Create a workspace",
    description: "Sign up and create a workspace for your team in under a minute.",
  },
  {
    step: "02",
    icon: Workflow,
    title: "Add your projects",
    description: "Break work into projects and tasks that everyone can see and own.",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Ship together",
    description: "Track progress, remove blockers, and celebrate wins as a team.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Lead, Northwind Studios",
    quote:
      "We tried three other tools before Clarity. It is the first one our team actually wanted to keep using.",
    initials: "SC",
  },
  {
    name: "Jamal Ortiz",
    role: "Operations Manager, Atlas Labs",
    quote:
      "The interface feels calm, fast, and surprisingly premium. Our weekly planning time dropped by half.",
    initials: "JO",
  },
  {
    name: "Priya Nair",
    role: "Founder, Helio Works",
    quote:
      "Clarity gave us the structure we needed without forcing a heavy process on the team.",
    initials: "PN",
  },
];

const faqItems = [
  {
    value: "trial",
    question: "Is there a free trial?",
    answer:
      "Yes. Every paid plan starts with a 14-day free trial. You can also use the Starter plan for free indefinitely.",
  },
  {
    value: "change-plan",
    question: "Can I change plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade at any time, and changes take effect on your next billing cycle.",
  },
  {
    value: "cancel",
    question: "How do I cancel?",
    answer:
      "You can cancel your subscription from your workspace settings at any time. No cancellation fees or hidden charges.",
  },
  {
    value: "data",
    question: "Where is my data stored?",
    answer:
      "Your data is stored in secure, SOC 2 compliant data centers with encryption at rest and in transit.",
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const staggerReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Clarity — Simple project management for focused teams" },
      {
        name: "description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      {
        property: "og:title",
        content: "Clarity — Simple project management for focused teams",
      },
      {
        property: "og:description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const reduceMotion = Boolean(useReducedMotion());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-white/60 bg-white/75 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-white/60",
          scrolled && "shadow-[0_18px_50px_-28px_rgba(37,99,235,0.35)]",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3 font-semibold tracking-tight text-foreground">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground shadow-lg shadow-primary/20">
              <Layout className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-base leading-none">Clarity</span>
              <span className="mt-1 block text-xs font-medium text-muted-foreground">
                Enterprise planning
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative transition-colors duration-200 hover:text-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="ghost" size="sm" className="rounded-full px-4 text-muted-foreground">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full bg-primary px-5 shadow-lg shadow-primary/20">
              <Link to="/signup">Start free trial</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="rounded-full border-emerald-500/20 bg-white px-5 text-emerald-700 hover:bg-emerald-50">
              <Link to="/chat">Chat</Link>
            </Button>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-foreground shadow-sm transition hover:bg-white md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={cn(
            "overflow-hidden border-t border-border/60 bg-white/90 px-4 transition-all duration-300 md:hidden",
            mobileMenuOpen ? "max-h-96 py-4" : "max-h-0 py-0",
          )}
        >
          <nav className="flex flex-col gap-3 text-sm font-medium text-muted-foreground">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="my-1 border-t border-border/70" />
            <Link to="/login" className="rounded-xl px-3 py-2 text-foreground transition-colors hover:bg-accent">
              Log in
            </Link>
            <Link to="/signup" className="rounded-xl px-3 py-2 text-foreground transition-colors hover:bg-accent">
              Start free trial
            </Link>
            <Link to="/chat" className="rounded-xl px-3 py-2 text-foreground transition-colors hover:bg-accent">
              Chat
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.16),transparent_36%),radial-gradient(circle_at_top_right,rgba(52,211,153,0.14),transparent_28%),linear-gradient(180deg,#fbfffd_0%,#f4fbf7_55%,#eaf8f0_100%)]" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-12 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
            animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 12, 0], scale: [1, 1.08, 1] }}
            transition={reduceMotion ? undefined : { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute right-0 top-32 -z-10 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl"
            animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, 16, 0], scale: [1, 1.12, 1] }}
            transition={reduceMotion ? undefined : { duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
            <motion.div
              className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16"
              variants={staggerReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.div variants={sectionReveal} className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/10 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm shadow-emerald-500/10 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4" />
                  Premium project orchestration for focused teams
                </div>

                <h1 className="mt-6 max-w-2xl text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
                  Project management without the noise
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
                  Clarity gives small teams a clean, focused workspace to plan tasks, track
                  progress, and ship work together. No bloat, no steep learning curve.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 rounded-full bg-emerald-600 px-6 text-base shadow-[0_18px_35px_-18px_rgba(16,185,129,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-500"
                  >
                    <a href="#pricing">
                      Start free trial
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-border/80 bg-white/85 px-6 text-base shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <a href="#features">See product tour</a>
                  </Button>
                </div>

                <form className="mt-7 flex max-w-xl flex-col gap-3 rounded-3xl border border-border/80 bg-white/80 p-3 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.4)] backdrop-blur-sm sm:flex-row">
                  <label className="sr-only" htmlFor="hero-email">
                    Work email
                  </label>
                  <Input
                    id="hero-email"
                    type="email"
                    placeholder="Enter your work email"
                    aria-label="Work email"
                    className="h-12 flex-1 rounded-2xl border-border/80 bg-white/90 px-4 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 rounded-2xl bg-emerald-600 px-6 shadow-lg shadow-emerald-500/20 hover:bg-emerald-500"
                  >
                    Get started
                  </Button>
                </form>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-700">
                    <Check className="h-4 w-4" />
                    Free 14-day trial
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-white/70 px-3 py-1.5">
                    <Check className="h-4 w-4 text-emerald-600" />
                    No credit card required
                  </div>
                </div>

                <motion.div
                  className="mt-10 grid gap-3 sm:grid-cols-3"
                  variants={staggerReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {heroStats.map((stat) => (
                    <motion.div
                      key={stat.label}
                      variants={sectionReveal}
                      whileHover={{ y: -4 }}
                      className="rounded-3xl border border-border/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm"
                    >
                      <div className="text-3xl font-semibold tracking-tight text-foreground">
                        <AnimatedNumber value={stat.value} suffix={stat.suffix} reduceMotion={reduceMotion} />
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                variants={sectionReveal}
                className="relative mx-auto w-full max-w-xl"
                style={{ perspective: 1200 }}
              >
                <motion.div
                  className="absolute -left-6 top-8 hidden rounded-3xl border border-white/70 bg-white/90 p-4 shadow-xl shadow-emerald-500/10 backdrop-blur-xl sm:block"
                  animate={reduceMotion ? undefined : { y: [0, -8, 0], x: [0, 4, 0] }}
                  transition={reduceMotion ? undefined : { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    Sprint health
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-foreground">94%</div>
                  <div className="mt-1 text-sm text-muted-foreground">On track this week</div>
                </motion.div>

                <motion.div
                  className="absolute -right-4 bottom-10 hidden rounded-3xl border border-white/70 bg-white/90 px-4 py-3 shadow-xl shadow-teal-500/10 backdrop-blur-xl lg:block"
                  animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
                  transition={reduceMotion ? undefined : { duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Secure by default
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">SOC 2 ready workflows</div>
                </motion.div>

                <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(52,211,153,0.14),transparent_36%)]" />
                  <div className="relative rounded-[1.75rem] border border-border/70 bg-white/90 p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Workspace overview</p>
                        <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                          Northwind launch plan
                        </h2>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-teal-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                      <div className="rounded-3xl border border-border/70 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 p-5">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Velocity</span>
                          <span className="inline-flex items-center gap-1 text-emerald-600">
                            <TrendingUp className="h-4 w-4" />
                            +18.4%
                          </span>
                        </div>
                        <div className="mt-4 grid grid-cols-4 items-end gap-2">
                          {[42, 58, 64, 88].map((height, index) => (
                            <motion.div
                              key={height}
                              className={cn(
                                "rounded-t-2xl bg-gradient-to-t from-emerald-500 to-teal-400 shadow-[0_12px_30px_-16px_rgba(16,185,129,0.45)]",
                                index === 3 && "from-emerald-500 via-teal-500 to-cyan-400",
                              )}
                              style={{ height: `${height}px` }}
                              initial={reduceMotion ? undefined : { scaleY: 0.3, opacity: 0 }}
                              animate={reduceMotion ? undefined : { scaleY: 1, opacity: 1 }}
                              transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                            />
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                          <span>Mon</span>
                          <span>Thu</span>
                          <span>Fri</span>
                        </div>
                      </div>

                      <div className="grid gap-4">
                        <div className="rounded-3xl border border-border/70 bg-white p-4 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                                Active blockers
                              </div>
                              <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                                <AnimatedNumber value={6} reduceMotion={reduceMotion} />
                              </div>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                              <Clock3 className="h-5 w-5" />
                            </div>
                          </div>
                        </div>

                        <div className="rounded-3xl border border-border/70 bg-white p-4 shadow-sm">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Team pulse</span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">
                              <Check className="h-3.5 w-3.5" />
                              Healthy
                            </span>
                          </div>
                          <div className="mt-4 space-y-3">
                            {[
                              { label: "Design review", value: 92 },
                              { label: "Engineering", value: 84 },
                              { label: "Launch prep", value: 76 },
                            ].map((item) => (
                              <div key={item.label}>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="font-medium text-foreground">{item.label}</span>
                                  <span className="text-muted-foreground">{item.value}%</span>
                                </div>
                                <div className="mt-2 h-2 rounded-full bg-muted">
                                  <div
                                    className="h-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400"
                                    style={{ width: `${item.value}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      {[
                        { label: "Projects", value: "24" },
                        { label: "Done this week", value: "18" },
                        { label: "Open cycles", value: "3" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-2xl border border-border/70 bg-slate-50/70 p-4">
                          <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                            {item.label}
                          </div>
                          <div className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <div className="mt-14 border-y border-border/70 py-6">
              <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  Trusted by teams shipping faster every week
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {companyLogos.map((company) => (
                    <div
                      key={company}
                      className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      {company}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative border-t border-border/70 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <motion.div
              className="mb-12 max-w-2xl"
              variants={sectionReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                Designed for calm execution
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
                Everything you need, nothing more
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Built for teams that want to move fast without getting lost in complex workflows.
              </p>
            </motion.div>

            <motion.div
              className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              variants={staggerReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {featureCards.map((feature) => (
                <motion.div key={feature.title} variants={sectionReveal} whileHover={{ y: -8 }}>
                  <FeatureCard
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            className="mb-12 text-center"
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
              <Globe className="h-4 w-4 text-primary" />
              Fast to adopt, easy to scale
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Get your team up and running in minutes
            </h2>
          </motion.div>

          <motion.div
            className="grid gap-8 md:grid-cols-3"
            variants={staggerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {workflowSteps.map((step) => (
              <motion.div key={step.step} variants={sectionReveal} whileHover={{ y: -6 }}>
                <StepCard
                  step={step.step}
                  icon={step.icon}
                  title={step.title}
                  description={step.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="relative overflow-hidden border-y border-border/70 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.12),transparent_36%)]" />
          <motion.div
            aria-hidden="true"
            className="absolute left-6 top-6 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl"
            animate={reduceMotion ? undefined : { y: [0, 18, 0], x: [0, 8, 0] }}
            transition={reduceMotion ? undefined : { duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-8 right-4 h-40 w-40 rounded-full bg-teal-300/20 blur-3xl"
            animate={reduceMotion ? undefined : { y: [0, -14, 0], x: [0, -10, 0] }}
            transition={reduceMotion ? undefined : { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <motion.div
              className="mb-12 max-w-2xl"
              variants={sectionReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/10 bg-white/90 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur-sm">
                <MessageSquareText className="h-4 w-4" />
                Loved by product, ops, and engineering teams
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
                Teams trust Clarity to keep execution calm and visible
              </h2>
            </motion.div>

            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-[0_26px_70px_-34px_rgba(37,99,235,0.25)] backdrop-blur-xl">
              <motion.div
                className="flex gap-6"
                animate={reduceMotion ? undefined : { x: [0, "-50%"] }}
                transition={reduceMotion ? undefined : { duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                {Array.from({ length: 2 }).map((_, duplicateIndex) => (
                  <div key={duplicateIndex} className="flex min-w-full gap-6">
                    {testimonials.map((testimonial) => (
                      <TestimonialCard key={`${duplicateIndex}-${testimonial.name}`} {...testimonial} />
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            className="mb-12 text-center"
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
              <Check className="h-4 w-4 text-emerald-600" />
              Straightforward pricing
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Start free, then scale as your team grows
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Clear pricing with room to grow when your workflow gets bigger.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 lg:grid-cols-3"
            variants={staggerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={sectionReveal} whileHover={{ y: -6 }}>
              <PricingCard
                name="Starter"
                price="$0"
                description="For individuals and small side projects."
                features={["Up to 3 projects", "2 team members", "Basic task boards"]}
                cta="Get started free"
                variant="outline"
              />
            </motion.div>
            <motion.div variants={sectionReveal} whileHover={{ y: -10 }}>
              <PricingCard
                name="Team"
                price="$12"
                period="/user/month"
                description="For growing teams that need to move faster."
                features={[
                  "Unlimited projects",
                  "Unlimited team members",
                  "Advanced progress tracking",
                  "Priority support",
                ]}
                cta="Start free trial"
                variant="highlight"
              />
            </motion.div>
            <motion.div variants={sectionReveal} whileHover={{ y: -6 }}>
              <PricingCard
                name="Business"
                price="$29"
                period="/user/month"
                description="For organizations with advanced needs."
                features={[
                  "Everything in Team",
                  "SSO and audit logs",
                  "Custom workflows",
                  "Dedicated account manager",
                ]}
                cta="Contact sales"
                variant="outline"
              />
            </motion.div>
          </motion.div>
        </section>

        <section id="faq" className="border-t border-border/70 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <motion.div
              className="mb-10 text-center"
              variants={sectionReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
                <ChevronRight className="h-4 w-4 text-primary" />
                Frequently asked questions
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
                Everything teams want to know before they start
              </h2>
            </motion.div>

            <div className="rounded-[2rem] border border-border/70 bg-white/80 p-4 shadow-[0_24px_60px_-35px_rgba(15,23,42,0.3)] backdrop-blur-xl sm:p-6">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqItems.map((item) => (
                  <AccordionItem
                    key={item.value}
                    value={item.value}
                    className="rounded-2xl border border-border/70 bg-white px-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline [&>svg]:text-primary">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 pr-8 text-sm leading-7 text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_45%,#60a5fa_100%)] p-8 text-white shadow-[0_30px_90px_-36px_rgba(37,99,235,0.7)] sm:p-12 lg:p-16"
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(191,219,254,0.22),transparent_28%)]" />
            <motion.div
              aria-hidden="true"
              className="absolute left-6 top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl"
              animate={reduceMotion ? undefined : { y: [0, 14, 0], scale: [1, 1.08, 1] }}
              transition={reduceMotion ? undefined : { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute bottom-4 right-10 h-28 w-28 rounded-full bg-sky-200/20 blur-2xl"
              animate={reduceMotion ? undefined : { y: [0, -16, 0], scale: [1, 1.12, 1] }}
              transition={reduceMotion ? undefined : { duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
                  <Sparkles className="h-4 w-4" />
                  Enterprise-grade clarity, without enterprise weight
                </div>
                <h2 className="mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                  Ready to bring clarity to your work?
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-8 text-blue-50/90">
                  Join hundreds of teams who have simplified the way they manage projects.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    size="lg"
                    className="h-12 rounded-full bg-white px-6 text-base text-primary shadow-[0_18px_40px_-18px_rgba(255,255,255,0.9)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/95"
                  >
                    Start your free trial
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-white/30 bg-white/10 px-6 text-base text-white backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                  >
                    Talk to sales
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {[
                  { label: "Weekly planning", value: "2 hrs saved" },
                  { label: "Launch readiness", value: "99%" },
                  { label: "Team adoption", value: "96%" },
                  { label: "Support response", value: "< 30 min" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
                    <div className="text-sm text-blue-50/80">{item.label}</div>
                    <div className="mt-2 text-2xl font-semibold tracking-tight text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-border/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <a href="/" className="flex items-center gap-3 font-semibold tracking-tight text-foreground">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground shadow-lg shadow-primary/20">
                  <Layout className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-base leading-none">Clarity</span>
                  <span className="mt-1 block text-xs font-medium text-muted-foreground">
                    Project management for focused teams
                  </span>
                </div>
              </a>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Premium project management that keeps teams aligned, moves quickly, and stays calm
                under pressure.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {[
                  { label: "Privacy", href: "#" },
                  { label: "Terms", href: "#" },
                  { label: "Security", href: "#" },
                  { label: "Contact", href: "#" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/20 hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Product
                </h3>
                <nav className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                  {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="transition-colors hover:text-primary">
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Newsletter
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Product updates, launch notes, and workflow insights once a month.
                </p>
                <form className="mt-4 flex gap-2">
                  <label className="sr-only" htmlFor="footer-email">
                    Email address
                  </label>
                  <Input
                    id="footer-email"
                    type="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    className="h-11 rounded-full border-border/80 bg-white px-4 shadow-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  />
                  <Button className="h-11 rounded-full px-5 shadow-lg shadow-primary/20">
                    Subscribe
                  </Button>
                </form>
                <div className="mt-5 flex items-center gap-3">
                  {["X", "in", "GH"].map((label) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-white text-xs font-semibold text-muted-foreground transition hover:border-primary/20 hover:text-primary"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Clarity, Inc. All rights reserved.</p>
            <p>Built for teams that value speed, focus, and polish.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AnimatedNumber({
  value,
  suffix = "",
  reduceMotion,
}: {
  value: number;
  suffix?: string;
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    if (reduceMotion) {
      setCurrentValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrentValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {currentValue}
      {suffix}
    </span>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Layout;
  title: string;
  description: string;
}) {
  return (
    <Card className="group relative overflow-hidden rounded-3xl border-border/70 bg-white/85 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.35)] backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/20 hover:shadow-[0_24px_50px_-28px_rgba(16,185,129,0.24)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.08),transparent_28%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <CardContent className="relative p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 ring-1 ring-emerald-500/10 transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function StepCard({
  step,
  icon: Icon,
  title,
  description,
}: {
  step: string;
  icon: typeof Sparkles;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-white/85 p-6 shadow-[0_16px_40px_-30px_rgba(15,23,42,0.35)] backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold tracking-[0.3em] text-muted-foreground">{step}</span>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  variant,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  variant: "outline" | "highlight";
}) {
  const isHighlight = variant === "highlight";

  return (
    <Card
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[2rem] border-border/70 bg-white/85 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_-30px_rgba(37,99,235,0.3)]",
        isHighlight && "border-emerald-500/30 ring-1 ring-emerald-500/10",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          isHighlight && "opacity-100",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.12),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.75),rgba(248,250,252,0.85))]" />
      </div>
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="relative">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">{name}</h3>
          {isHighlight && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              Most popular
            </div>
          )}
        </div>
        <div className="mt-4 flex items-baseline">
          <span className="text-4xl font-semibold tracking-tight text-foreground">{price}</span>
          {period && <span className="ml-1 text-sm text-muted-foreground">{period}</span>}
        </div>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          className="relative mt-8 w-full rounded-full shadow-lg shadow-primary/15"
          variant={isHighlight ? "default" : "outline"}
        >
          {cta}
        </Button>
      </CardContent>
    </Card>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
  initials,
}: {
  name: string;
  role: string;
  quote: string;
  initials: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="w-[340px] shrink-0 rounded-[1.75rem] border border-border/70 bg-white p-6 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.35)]"
    >
      <div className="flex items-center gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="mt-4 text-base leading-8 text-foreground">“{quote}”</p>
      <div className="mt-6 flex items-center gap-3">
        <Avatar className="h-12 w-12 border border-border/70 bg-gradient-to-br from-emerald-100 to-teal-100">
          <AvatarFallback className="bg-transparent text-sm font-semibold text-emerald-700">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium text-foreground">{name}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
        </div>
      </div>
    </motion.div>
  );
}
