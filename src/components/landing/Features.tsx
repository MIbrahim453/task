import { Card, CardContent } from "@/components/ui/card";
import { Layout, Zap, Users, BarChart3, Shield, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";

function FeatureCard({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}>
      <Card className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <CardContent className="relative p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            {icon}
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

const features = [
  {
    icon: <Layout className="h-5 w-5" />,
    title: "Simple task boards",
    description: "Organize work with drag-and-drop boards that stay out of your way.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Fast prioritization",
    description: "Focus on what matters today with clear priorities and due dates.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Team collaboration",
    description: "Comment, assign, and mention teammates to keep everyone aligned.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Clear progress",
    description: "See project health at a glance with lightweight progress tracking.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Private by default",
    description: "Your data is encrypted and only visible to people you invite.",
  },
  {
    icon: <Check className="h-5 w-5" />,
    title: "Zero setup",
    description: "Create a project in seconds and invite your team with one link.",
  },
];

export function Features() {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="features" className="border-t border-border bg-muted/30">
      <div ref={ref} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything you need, nothing more
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for teams that want to move fast without getting lost in complex workflows.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={i}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
