import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "We migrated from a tool with 200+ features we never used. Clarity replaced it in a day and our sprint velocity went up 30%.",
    name: "Sarah Chen",
    role: "Product Lead, Northwind Studios",
    initials: "SC",
    gradient: "from-emerald-500/10 to-transparent",
  },
  {
    quote:
      "I set up our entire project board in ten minutes. Two weeks later, our design team shipped their first release on schedule for the first time.",
    name: "Marcus Rivera",
    role: "Engineering Manager, Brightpath",
    initials: "MR",
    gradient: "from-blue-500/10 to-transparent",
  },
  {
    quote:
      "The simplicity is the feature. Our non-technical teammates actually open Clarity every morning — that never happened with our old PM tool.",
    name: "Aisha Patel",
    role: "Operations Director, Cloudpeak",
    initials: "AP",
    gradient: "from-purple-500/10 to-transparent",
  },
];

export function Testimonials() {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="border-t border-border">
      <div ref={ref} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Loved by teams who ship
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don&rsquo;t take our word for it — hear from teams using Clarity every day.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{
                y: -4,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
            >
              <Card className="group relative h-full overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${t.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <CardContent className="relative flex h-full flex-col p-6">
                  <Quote className="mb-3 h-6 w-6 text-primary/30" />
                  <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                        {t.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
