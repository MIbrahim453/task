import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, AlertTriangle, CircleDot, Users, BarChart3 } from "lucide-react";

const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
});

type EmailFormValues = z.infer<typeof emailSchema>;

const tasks = [
  {
    title: "Design homepage wireframes",
    assignee: "SC",
    status: "Done",
    statusColor: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    icon: <Check className="h-3.5 w-3.5" />,
    checkColor: "border-emerald-500 bg-emerald-500",
    progress: 100,
  },
  {
    title: "Set up CI/CD pipeline",
    assignee: "MR",
    status: "In progress",
    statusColor: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    icon: <Clock className="h-3.5 w-3.5" />,
    checkColor: "border-amber-500",
    progress: 65,
  },
  {
    title: "Write API documentation",
    assignee: "AP",
    status: "Urgent",
    statusColor: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    checkColor: "border-rose-500",
    progress: 30,
  },
  {
    title: "User research interviews",
    assignee: "JK",
    status: "Todo",
    statusColor: "bg-muted text-muted-foreground",
    icon: <CircleDot className="h-3.5 w-3.5" />,
    checkColor: "border-muted-foreground/30",
    progress: 0,
  },
];

function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative w-full"
      style={{ perspective: 1200 }}
      aria-hidden="true"
    >
      {/* Glow effect behind the card */}
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20 opacity-60 blur-2xl" />

      <div className="relative overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xl shadow-primary/5">
        {/* Browser chrome bar */}
        <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="mx-auto flex items-center gap-2 rounded-md bg-background/80 px-3 py-1">
            <div className="h-3 w-3 rounded-sm bg-primary/20" />
            <span className="text-[10px] text-muted-foreground">app.clarity.com/projects</span>
          </div>
        </div>

        {/* App content */}
        <div className="p-4 sm:p-5">
          {/* Project header */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10">
                <BarChart3 className="h-3.5 w-3.5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Product Launch</p>
                <p className="text-[10px] text-muted-foreground">4 tasks · 2 members</p>
              </div>
            </div>
            <div className="flex -space-x-1.5">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[8px] font-medium text-primary">
                SC
              </div>
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-chart-2/10 text-[8px] font-medium text-chart-2">
                MR
              </div>
            </div>
          </div>

          {/* Task rows */}
          <div className="space-y-2">
            {tasks.map((task, i) => (
              <motion.div
                key={task.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="group flex items-center gap-3 rounded-lg border border-border/60 bg-background p-2.5 transition-all duration-200 hover:border-border hover:shadow-sm"
              >
                {/* Checkbox */}
                <div
                  className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-[1.5px] ${task.checkColor}`}
                >
                  {task.progress === 100 && <Check className="h-2.5 w-2.5 text-white" />}
                </div>

                {/* Title */}
                <span
                  className={`flex-1 text-xs font-medium ${
                    task.progress === 100 ? "text-muted-foreground line-through" : "text-foreground"
                  }`}
                >
                  {task.title}
                </span>

                {/* Avatar */}
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[7px] font-semibold text-muted-foreground">
                  {task.assignee}
                </div>

                {/* Status badge */}
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-medium ${task.statusColor}`}
                >
                  {task.icon}
                  {task.status}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">Overall progress</span>
              <span className="font-medium text-foreground">49%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "49%" }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (_data: EmailFormValues) => {
    setIsSubmitting(true);
    try {
      // TODO: Wire to a real API endpoint — this is a mock
      await new Promise((resolve) => setTimeout(resolve, 900));
      toast.success("You're on the list — check your inbox");
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left column — copy + form */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Now in public beta
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Project management{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              without the noise
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-muted-foreground"
          >
            Clarity gives small teams a clean, focused workspace to plan tasks, track progress, and
            ship work together. No bloat, no steep learning curve.
          </motion.p>
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
            noValidate
          >
            <div className="flex w-full max-w-sm flex-col sm:w-auto">
              <div className="flex items-center gap-2">
                <Input
                  type="email"
                  placeholder="Enter your work email"
                  className="h-11"
                  aria-label="Work email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "hero-email-error" : undefined}
                  {...register("email")}
                />
                <Button
                  size="lg"
                  className="shrink-0 shadow-sm"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Get started"}
                </Button>
              </div>
              {errors.email && (
                <p id="hero-email-error" className="mt-2 text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
          </motion.form>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            Free 14-day trial. No credit card required.
          </motion.p>
        </div>

        {/* Right column — product mockup */}
        <div className="mx-auto w-full max-w-lg lg:max-w-none">
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
