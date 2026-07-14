import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";

const ANNUAL_DISCOUNT = 0.8; // 20% discount

const plans = [
  {
    name: "Starter",
    monthlyPrice: 0,
    description: "For individuals and small side projects.",
    features: ["Up to 3 projects", "2 team members", "Basic task boards"],
    cta: "Get started free",
    variant: "outline" as const,
    gradient: "from-muted/20 to-transparent",
  },
  {
    name: "Team",
    monthlyPrice: 12,
    description: "For growing teams that need to move faster.",
    features: [
      "Unlimited projects",
      "Unlimited team members",
      "Advanced progress tracking",
      "Priority support",
    ],
    cta: "Start free trial",
    variant: "highlight" as const,
    gradient: "from-primary/10 to-transparent",
  },
  {
    name: "Business",
    monthlyPrice: 29,
    description: "For organizations with advanced needs.",
    features: [
      "Everything in Team",
      "SSO and audit logs",
      "Custom workflows",
      "Dedicated account manager",
    ],
    cta: "Contact sales",
    variant: "outline" as const,
    gradient: "from-purple-500/10 to-transparent",
  },
];

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  variant,
  gradient,
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  variant: "outline" | "highlight";
  gradient: string;
}) {
  const isHighlight = variant === "highlight";

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
      className="h-full"
    >
      <Card
        className={`group relative flex h-full flex-col overflow-hidden border-border transition-all duration-300 ${
          isHighlight
            ? "border-2 border-primary bg-background shadow-md shadow-primary/5"
            : "bg-background hover:border-border/80 hover:shadow-lg hover:shadow-primary/2"
        }`}
      >
        {/* Glow effect on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <CardContent className="relative flex flex-1 flex-col p-6">
          {isHighlight && (
            <span className="absolute right-4 top-4 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              Popular
            </span>
          )}
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>

          <div className="mt-4 flex items-baseline">
            <AnimatePresence mode="wait">
              <motion.span
                key={price}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="text-4xl font-semibold tracking-tight text-foreground"
              >
                {price}
              </motion.span>
            </AnimatePresence>
            {price !== "$0" && (
              <span className="ml-1 text-sm font-normal text-muted-foreground/80">
                {period}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-muted-foreground">{description}</p>

          <ul className="mt-6 flex-1 space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-foreground/95">
                <div className="mt-0.5 rounded-full bg-primary/10 p-0.5 text-primary">
                  <Check className="h-3 w-3 shrink-0" />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <Button className="mt-8 w-full shadow-sm" variant={isHighlight ? "default" : "outline"}>
            {cta}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Straightforward pricing
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Start free, then scale as your team grows.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium transition-colors duration-200 ${
              !isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
            aria-label="Toggle annual billing"
          />
          <span
            className={`text-sm font-medium transition-colors duration-200 ${
              isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Annual
            <span className="ml-1.5 inline-flex items-center rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      <div ref={ref} className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, i) => {
          const price =
            plan.monthlyPrice === 0
              ? "$0"
              : isAnnual
                ? `$${Math.round(plan.monthlyPrice * 12 * ANNUAL_DISCOUNT)}`
                : `$${plan.monthlyPrice}`;
          const period = isAnnual ? "/annual" : "/month";

          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <PricingCard
                name={plan.name}
                price={price}
                period={period}
                description={plan.description}
                features={plan.features}
                cta={plan.cta}
                variant={plan.variant}
                gradient={plan.gradient}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
