import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-hero pointer-events-none" aria-hidden />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-muted-foreground animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for new opportunities
          </div>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.05] animate-fade-up">
            <span className="gradient-text">Sateesh Yadav</span>
          </h1>

          <p
            className="mt-5 text-lg md:text-2xl font-medium text-foreground/90 animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            Backend Developer · <span className="gradient-primary-text">Laravel Specialist</span>
          </p>

          <p
            className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            I build scalable backend systems, APIs, and high-performance web
            applications — turning complex business logic into reliable products.
          </p>

          <div
            className="mt-9 flex flex-col sm:flex-row gap-3 justify-center animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:shadow-elevated transition-all hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full glass hover:bg-secondary font-medium transition-all hover:-translate-y-0.5"
            >
              <Mail size={16} />
              Contact Me
            </a>
            <a
              href="/Sateesh_Resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full glass hover:bg-secondary font-medium transition-all hover:-translate-y-0.5"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          <div
            className="mt-14 flex flex-wrap justify-center gap-3 text-xs font-mono text-muted-foreground animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            {["PHP", "Laravel", "CodeIgniter", "Vue.js", "REST APIs", "HTML", "CSS", "Bootstrap", "Ajax", "jQuery" ,"JavaScript", "MySQL", "MariaDB", "Redis", "Third-party API Integration", "Git", "Jira", "Basic Server Management", "Deployment", "AI Tools/Editer"].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full glass flex items-center gap-1.5">
                <Sparkles size={10} className="text-primary" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
