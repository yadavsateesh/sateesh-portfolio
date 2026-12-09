import { Briefcase } from "lucide-react";

const roles = [
  {
    company: "Globalia Soft LLP",
    title: "Backend Developer",
    period: "Jun-2025 — April-2026",
    points: [
      "Built and maintained Laravel APIs powering ecommerce and healthcare products.",
      "Improved query performance and reduced response times across critical endpoints.",
      "Owned third-party integrations including payment, OCR, and notification services.",
    ],
  },
  {
    company: "Agami Tech",
    title: "Backend Developer",
    period: "March-2024 — Nov-2024",
    points: [
      "Contributed core modules to Intalk.io, an enterprise IVR and call-center platform.",
      "Designed reliable APIs handling high call volumes and real-time event flows.",
      "Worked closely with product to translate complex telephony logic into clean code.",
    ],
  },
  {
    company: "CHK Technology",
    title: "Backend Developer",
    period: "July-2022 — Jan-2024",
    points: [
      "Shipped first production features in PHP/Laravel within weeks of joining.",
      "Built CRUD modules, auth flows, and helped maintain internal tooling.",
      "Learned production discipline: code review, releases, and bug triage.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
            03 — Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Where I've shipped real work.
          </h2>
        </div>

        <div className="mt-12 relative">
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-border md:-translate-x-1/2" aria-hidden />

          <div className="space-y-8">
            {roles.map((r, i) => (
              <div
                key={r.company}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 top-6 w-3 h-3 rounded-full bg-gradient-primary md:-translate-x-1/2 ring-4 ring-background" />

                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <div className="text-xs font-mono text-muted-foreground">{r.period}</div>
                  <h3 className="mt-1 text-xl font-semibold">{r.company}</h3>
                  <div className="text-sm text-primary mt-1">{r.title}</div>
                </div>

                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pl-12" : "md:text-right md:pr-12"}`}>
                  <div className="glass rounded-2xl p-5 hover:shadow-card transition-shadow">
                    <div className="flex items-center gap-2 text-primary mb-3 md:hidden">
                      <Briefcase size={14} />
                      <span className="text-xs font-mono">{r.title}</span>
                    </div>
                    <ul className="space-y-2">
                      {r.points.map((p) => (
                        <li key={p} className={`text-sm text-muted-foreground leading-relaxed flex gap-2 ${i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}>
                          <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
