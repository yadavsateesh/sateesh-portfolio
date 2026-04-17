import { Code2, Database, Plug, Rocket } from "lucide-react";

const stats = [
  { label: "Years of Experience", value: "3.2+" },
  { label: "Production Projects", value: "10+" },
  { label: "APIs Shipped", value: "50+" },
];

const highlights = [
  {
    icon: Code2,
    title: "Backend Engineering",
    text: "Architecting Laravel apps with clean, maintainable PHP and a focus on long-term reliability.",
  },
  {
    icon: Database,
    title: "Data Modeling",
    text: "Designing performant MySQL schemas and queries that scale with real-world traffic.",
  },
  {
    icon: Plug,
    title: "API Integrations",
    text: "Connecting Twilio, OCR providers, SMS gateways, and third-party services end-to-end.",
  },
  {
    icon: Rocket,
    title: "Real Products",
    text: "Shipping IVR systems, CRMs, and logistics platforms used by real businesses every day.",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
              01 — About
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight gradient-text">
              Backend developer focused on impact, not noise.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              I'm a backend developer with 3.2+ years of experience building
              production-grade systems with Laravel, PHP, and MySQL. My work spans
              CRM platforms, IVR systems, logistics tools, and ecommerce — all
              powered by clean APIs and well-thought-out data layers.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I care about how systems behave under load, how teams ship safely,
              and how integrations stay maintainable as products grow.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4">
                  <div className="text-2xl md:text-3xl font-bold gradient-primary-text">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="group glass rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 hover:shadow-card"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-accent text-accent-foreground grid place-items-center mb-4 group-hover:scale-110 transition-transform">
                  <h.icon size={20} />
                </div>
                <h3 className="font-semibold text-lg">{h.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
