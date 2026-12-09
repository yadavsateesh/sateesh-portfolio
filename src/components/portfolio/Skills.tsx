import { Server, Layout, Database, Wrench } from "lucide-react";

const groups = [
  {
    icon: Server,
    title: "Backend",
    items: ["PHP", "Laravel", "CodeIgniter", "Basic NodeJs", "REST APIs", "Authentication", "Queues"],
  },
  {
    icon: Layout,
    title: "Frontend",
    items: ["Ajax", "jQuery", "JavaScript", "Vue.js", "AngularJS", "HTML/CSS", "Bootstrap", "Tailwind"],
  },
  {
    icon: Database,
    title: "Database",
    items: ["MySQL", "MariaDB", "Redis", "Query Optimization", "Migrations"],
  },
  {
    icon: Wrench,
    title: "Tools & DevOps",
    items: ["Git", "Jira", "Deployment", "Server Management", "Linux", "AI Tools/Editers"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-surface-elevated/40">
      <div className="container">
        <div className="max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
            02 — Skills
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            The stack I work with daily.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A focused toolkit refined over years of shipping real products.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g) => (
            <div
              key={g.title}
              className="glass rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 hover:shadow-card group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent text-accent-foreground grid place-items-center group-hover:scale-110 transition-transform">
                  <g.icon size={18} />
                </div>
                <h3 className="font-semibold">{g.title}</h3>
              </div>
              <ul className="space-y-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
