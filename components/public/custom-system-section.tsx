import { ArrowUpRight, MessageCircle, PenLine, Sparkles, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_URL, SITE_URL } from "@/lib/types";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Share the need",
    copy: "Tell Apex Solution what the system should manage, who will use it, and where the current process slows down.",
    icon: PenLine,
    tone: "bg-cyan-500/12 text-cyan-800 ring-cyan-300/40",
  },
  {
    title: "Shape the product",
    copy: "Apex Solution turns that need into a working system, from the first workflow through the screens people use every day.",
    icon: Workflow,
    tone: "bg-violet-500/12 text-violet-800 ring-violet-300/40",
  },
  {
    title: "Start the conversation",
    copy: "The same contact page is ready when a catalog product is still being prepared and is not open as a live link.",
    icon: MessageCircle,
    tone: "bg-amber-500/15 text-amber-800 ring-amber-300/40",
  },
] as const;

export function CustomSystemSection() {
  return (
    <section className="relative overflow-hidden pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-6 left-[-8%] size-64 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="absolute right-[-6%] bottom-0 size-72 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 size-56 -translate-x-1/2 rounded-full bg-violet-200/20 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="glass-panel relative overflow-hidden rounded-[36px]">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/20 to-cyan-100/70" />
          <div className="absolute -top-20 right-10 size-56 rounded-full bg-amber-300/25 blur-3xl" />
          <div className="absolute -bottom-24 left-8 size-64 rounded-full bg-cyan-300/25 blur-3xl" />

          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:p-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-800 uppercase">
                <Sparkles className="size-3.5" />
                Need a custom system?
              </div>
              <div className="max-w-2xl space-y-3">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Apex Solution can shape the next product{" "}
                  <span className="gradient-text">with you.</span>
                </h2>
                <p className="text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  Bring the workflow you want to run. Apex Solution can plan,
                  build, and refine a system around it, and the contact page is
                  the same next step when a catalog product is not link-ready yet.
                </p>
              </div>

              <div className="grid gap-3">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="flex gap-3 rounded-[24px] border border-white/70 bg-white/70 p-4"
                    >
                      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-2xl ring-1", step.tone)}>
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                          0{index + 1}
                        </p>
                        <p className="mt-1 text-sm font-semibold">{step.title}</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.copy}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-slate-950 px-6 py-7 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
              <div className="absolute -top-16 -right-10 size-44 rounded-full bg-cyan-400/30 blur-3xl" />
              <div className="absolute -bottom-16 -left-8 size-44 rounded-full bg-amber-300/25 blur-3xl" />
              <div className="relative space-y-4">
                <p className="text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase">
                  Start a project
                </p>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Talk with Apex Solution about the system you want to launch.
                </h3>
                <p className="text-sm leading-6 text-white/75">
                  Use the contact page for a new build, a product that is still
                  being prepared, or a conversation about the live catalog.
                </p>
              </div>
              <div className="relative mt-8 flex flex-col gap-3">
                <Button asChild size="lg" className="cta-gradient hover:opacity-100">
                  <a href={CONTACT_URL} target="_blank" rel="noreferrer">
                    Start a conversation
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                >
                  <a href={SITE_URL} target="_blank" rel="noreferrer">
                    Visit Apex Solution
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
