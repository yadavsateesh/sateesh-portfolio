import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "sateeshyadav.official@gmail.com",
    href: "mailto:sateeshyadav.official@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7990901767",
    href: "tel:+91-7990901767",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/sateeshyadav",
    href: "https://linkedin.com/in/sateeshyadav",
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28 overflow-hidden">
      <div className="container">
        <div className="relative glass rounded-3xl p-5 md:p-14 overflow-hidden">
          <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" aria-hidden />
          <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-primary-glow/10 blur-3xl pointer-events-none" aria-hidden />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div className="min-w-0">
              <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
                05 — Contact
              </div>
              <h2 className="text-3xl md:text-5xl font-bold gradient-text leading-tight break-words">
                Have a backend problem worth solving?
              </h2>
              <p className="mt-4 text-muted-foreground break-words">
                I'm open to full-time roles, contract work, and interesting backend
                challenges. Let's talk.
              </p>
              <a
                href="mailto:sateeshyadav.official@gmail.com"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:-translate-y-0.5 transition-transform"
              >
                Start a conversation
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="space-y-3 min-w-0">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === "LinkedIn" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-3 p-4 rounded-2xl border border-border bg-card/40 hover:bg-card hover:-translate-y-0.5 transition-all min-w-0"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-accent text-accent-foreground grid place-items-center">
                    <c.icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-muted-foreground">{c.label}</div>
                    <div className="font-medium text-sm break-all">{c.value}</div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 hidden sm:block text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
