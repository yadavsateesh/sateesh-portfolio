import { GraduationCap, MapPin, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Applications",
    short: "BCA",
    institution: "Vimal Tormal Podar College",
    university: "Veer Narmad South Gujarat University",
    period: "2018 – 2021",
  },
];

export const Education = () => {
  return (
    <section id="education" className="section-padding bg-surface-elevated/40">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Simple centered heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
            <p className="mt-2 text-muted-foreground">Academic Background</p>
          </div>

          {/* Education card */}
          {education.map((e) => (
            <div
              key={e.degree}
              className="glass rounded-3xl p-8 md:p-10 hover:shadow-card transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                {/* Icon badge */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-primary grid place-items-center shrink-0 shadow-glow">
                  <GraduationCap size={32} className="text-primary-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Degree with badge */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-2xl md:text-3xl font-bold">
                      {e.degree}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                      {e.short}
                    </span>
                  </div>

                  {/* Institution */}
                  <div className="space-y-2 mb-4">
                    <p className="text-lg font-medium text-foreground/90">
                      {e.institution}
                    </p>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin size={16} className="text-primary" />
                      <span className="text-sm">{e.university}</span>
                    </div>
                  </div>

                  {/* Period */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
                    <Calendar size={14} className="text-primary" />
                    <span className="text-sm font-medium">{e.period}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
