import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const companies = [
  "Acmesoft",
  "Brightpath",
  "Cloudpeak",
  "Datavine",
  "Echoworks",
  "Fieldstack",
  "Greenline",
  "Horizonix",
];

export function LogoStrip() {
  return (
    <section className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Trusted by teams at
        </p>
        {/* Infinite scrolling carousel */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-muted/40 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-muted/40 to-transparent sm:w-24" />

          <motion.div
            className="flex items-center gap-12 sm:gap-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {/* Duplicate items for seamless loop */}
            {[...companies, ...companies].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="shrink-0 text-xl font-bold tracking-tight text-foreground/50 transition-colors duration-300 hover:text-foreground/80 select-none sm:text-2xl"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
