import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";
import { HelpCircle, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    value: "trial",
    question: "Is there a free trial?",
    answer:
      "Yes, absolutely. Every paid plan starts with a 14-day free trial, no credit card required. You can also use our Starter plan for free indefinitely for up to 2 team members.",
  },
  {
    value: "change-plan",
    question: "Can I change plans later?",
    answer:
      "Yes. You can upgrade, downgrade, or switch between monthly and annual billing cycles at any time from your workspace settings page. Pro-rated adjustments will be calculated automatically.",
  },
  {
    value: "cancel",
    question: "How do I cancel?",
    answer:
      "You can cancel your subscription with a single click in your billing panel. Your workspace will remain active until the end of your current billing period.",
  },
  {
    value: "data",
    question: "Where is my data stored?",
    answer:
      "Your data is hosted securely in SOC 2 Type II certified cloud environments. We enforce end-to-end encryption in transit (TLS 1.3) and at rest (AES-256) for all user data.",
  },
  {
    value: "support",
    question: "Do you offer customer support?",
    answer:
      "Yes, we offer priority email and chat support for Team plans, and a dedicated account manager with custom SLAs for our Business customers.",
  },
];

export function Faq() {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="faq" className="border-t border-border bg-muted/30">
      <div ref={ref} className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Intro text */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <HelpCircle className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Can&rsquo;t find the answer you&rsquo;re looking for? Reach out to our customer
                support team and we will get back to you shortly.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Button
                  variant="outline"
                  className="justify-start gap-2 bg-background hover:bg-muted/50"
                  size="sm"
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  Live chat support
                </Button>
                <Button
                  variant="outline"
                  className="justify-start gap-2 bg-background hover:bg-muted/50"
                  size="sm"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  Email support
                </Button>
              </div>
            </div>
          </div>

          {/* Accordion Questions */}
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={faq.value}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <AccordionItem
                    value={faq.value}
                    className="rounded-xl border border-border/80 bg-card px-4 py-1 transition-all duration-300 hover:border-primary/20 hover:shadow-sm"
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline text-foreground">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
