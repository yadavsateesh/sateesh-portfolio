import { ExternalLink, Folder } from "lucide-react";

const projects = [
  {
    name: "CargoFlare",
    tagline: "CRM + Logistics Platform",
    problem: "Logistics teams juggling shipments, customers, and operations across disconnected tools.",
    role: "Backend Developer — modules, APIs, integrations.",
    features: ["Shipment tracking", "Customer CRM", "Role-based access", "Integration APIs"],
    stack: ["Laravel", "MySQL", "REST APIs"],
    link: "#",
  },
  {
    name: "Intalk.io",
    tagline: "Enterprise IVR System",
    problem: "Call centers needing reliable IVR flows with real-time monitoring and analytics.",
    role: "Backend Developer — telephony APIs and call flow logic.",
    features: ["IVR builder", "Call routing", "API integration", "Live dashboards"],
    stack: ["Laravel", "PHP", "Node.js", "MySQL", "Lua", "AngularJs","FreeSWITCH"],
    link: "#",
  },
  {
    name: "Sherlock IT",
    tagline: "Data Intelligence Platform",
    problem: "Turning scattered data sources into actionable intelligence for IT teams.",
    role: "Backend Developer — data pipelines and APIs.",
    features: ["Search APIs", "Auth"],
    stack: ["Python","Vue.Js", "MySQL", "REST APIs"],
    link: "#",
  },
  {
    name: "Goldcity",
    tagline: "Ecommerce Platform",
    problem: "A scalable storefront with reliable checkout and inventory management.",
    role: "Backend Developer — catalog, orders, and payments.",
    features: ["Product Management", "Cart & checkout", "Order management", "Admin panel", "Store panel","User panel"],
    stack: ["CodeIgniter4", "MySQL", "Payment Gateway Integration"],
    link: "#",
  },
  {
    name: "Render Health",
    tagline: "Doctor Panel",
    problem: "Doctors needing a clean panel to manage patients, appointments, and records.",
    role: "Backend Developer — APIs, auth, and clinical workflows.",
    features: ["Appointments", "Patient records", "Notifications (SMS)", "Secure auth"],
    stack: ["Laravel", "MySQL", "Twilio SMS API"],
    link: "#",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-surface-elevated/40">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
              04 — Projects
            </div>
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">
              Project details.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Real products I've built or contributed to in production.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className={`group relative glass rounded-2xl p-6 md:p-7 hover:-translate-y-1 transition-all duration-300 hover:shadow-card overflow-hidden ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent text-accent-foreground grid place-items-center">
                      <Folder size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{p.name}</h3>
                      <div className="text-xs text-muted-foreground mt-0.5">{p.tagline}</div>
                    </div>
                  </div>
                  {p.link && (
                    <a
                      href={p.link}
                      aria-label={`Open ${p.name}`}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full hover:bg-secondary"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">Problem</div>
                    <p className="text-muted-foreground leading-relaxed">{p.problem}</p>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">My Role</div>
                    <p className="text-muted-foreground leading-relaxed">{p.role}</p>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">Key Features</div>
                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
                      {p.features.map((f) => (
                        <li key={f} className="text-muted-foreground flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-border/60 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-mono px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
