import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "sateesh.yadav@example.com",
    href: "mailto:sateesh.yadav@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 00000 00000",
    href: "tel:+910000000000",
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
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="relative glass rounded-3xl p-8 md:p-14 overflow-hidden">
          <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary/15 blur-3xl" aria-hidden />
          <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-primary-glow/10 blur-3xl" aria-hidden />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
                05 — Contact
              </div>
              <h2 className="text-4xl md:text-5xl font-bold gradient-text leading-tight">
                Have a backend problem worth solving?
              </h2>
              <p className="mt-4 text-muted-foreground max-w-md">
                I'm open to full-time roles, contract work, and interesting backend
                challenges. Let's talk.
              </p>
              <a
                href="mailto:sateesh.yadav@example.com"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:-translate-y-0.5 transition-transform"
              >
                Start a conversation
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="space-y-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === "LinkedIn" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card/40 hover:bg-card hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-accent text-accent-foreground grid place-items-center">
                      <c.icon size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{c.label}</div>
                      <div className="font-medium text-sm md:text-base">{c.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all"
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
