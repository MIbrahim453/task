import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";

function StepCard({
  step,
  title,
  description,
  index,
}: {
  step: string;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
          {step}
        </span>
        <h3 className="mt-4 text-xl font-semibold text-foreground">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}

export function HowItWorks() {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Get your team up and running in minutes
        </h2>
      </div>

      <div ref={ref} className="grid gap-8 md:grid-cols-3">
        {[
          {
            step: "01",
            title: "Create a workspace",
            description: "Sign up and create a workspace for your team in under a minute.",
          },
          {
            step: "02",
            title: "Add your projects",
            description: "Break work into projects and tasks that everyone can see and own.",
          },
          {
            step: "03",
            title: "Ship together",
            description: "Track progress, remove blockers, and celebrate wins as a team.",
          },
        ].map((item, i) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <StepCard
              step={item.step}
              title={item.title}
              description={item.description}
              index={i}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
