import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";
import { TrendingUp, Users, Clock, Star } from "lucide-react";

const stats = [
  {
    value: "50K+",
    label: "Tasks completed",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-400",
  },
  {
    value: "1,200+",
    label: "Active teams",
    icon: <Users className="h-5 w-5" />,
    color: "from-blue-500/20 to-blue-500/5 text-blue-600 dark:text-blue-400",
  },
  {
    value: "99.9%",
    label: "Uptime",
    icon: <Clock className="h-5 w-5" />,
    color: "from-amber-500/20 to-amber-500/5 text-amber-600 dark:text-amber-400",
  },
  {
    value: "4.8/5",
    label: "Average rating",
    icon: <Star className="h-5 w-5" />,
    color: "from-purple-500/20 to-purple-500/5 text-purple-600 dark:text-purple-400",
  },
];

export function StatsBar() {
  const { ref, isInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-border/80 hover:shadow-md"
            >
              {/* Subtle gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-b opacity-40 transition-opacity duration-300 group-hover:opacity-60 ${stat.color.split(" ")[0]} ${stat.color.split(" ")[1]}`}
              />
              <div className="relative">
                <div
                  className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-background/80 ${stat.color.split(" ").slice(2).join(" ")}`}
                >
                  {stat.icon}
                </div>
                <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
