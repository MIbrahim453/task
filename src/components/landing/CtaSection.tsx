import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";

export function CtaSection() {
  const { ref, isInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-8 text-center sm:p-12 lg:p-16"
      >
        {/* Decorative background glows */}
        <div className="pointer-events-none absolute -left-1/4 -top-1/2 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-1/2 -right-1/4 h-96 w-96 rounded-full bg-chart-2/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ready to bring clarity to your work?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Join hundreds of teams who have simplified the way they manage projects, collaborate,
            and ship software.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto shadow-sm">
              Start your free trial
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto hover:bg-muted/50">
              Talk to sales
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            No credit card required. 14-day free trial.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
