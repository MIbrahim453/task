import { Layout, Github, Twitter, Linkedin, Heart } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Roadmap", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Community", href: "#" },
    { label: "Guides", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const socialLinks = [
  { icon: <Twitter className="h-4 w-4" />, href: "#", label: "Twitter" },
  { icon: <Github className="h-4 w-4" />, href: "#", label: "GitHub" },
  { icon: <Linkedin className="h-4 w-4" />, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6 lg:gap-12">
          {/* Logo & Description */}
          <div className="col-span-2 flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2.5 font-semibold text-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Layout className="h-4 w-4" />
              </div>
              <span className="text-lg tracking-tight">Clarity</span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A clean, focused workspace designed for modern teams who want to build and ship
              software without the friction.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-muted-foreground transition-all duration-200 hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-span-1 flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <hr className="my-10 border-border/50" />

        {/* Bottom Panel */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Clarity, Inc. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Crafted with <Heart className="h-3 w-3 fill-rose-500 stroke-rose-500 animate-pulse" />{" "}
            for high performance teams.
          </p>
        </div>
      </div>
    </footer>
  );
}
