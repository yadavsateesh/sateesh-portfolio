import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div
        className={cn(
          "container flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300",
          scrolled ? "glass shadow-soft" : "bg-transparent"
        )}
      >
        <a href="#home" className="flex items-center gap-2 font-semibold">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-primary text-primary-foreground font-mono text-sm">
            SY
          </span>
          <span className="hidden sm:inline text-sm tracking-tight">Sateesh Yadav</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-all duration-300 rounded-full hover:bg-accent/80"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/Sateesh_Resume.pdf"
            download
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:shadow-elevated transition-all hover:-translate-y-0.5 text-sm"
          >
            <Download size={14} />
            Resume
          </a>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid place-items-center w-9 h-9 rounded-full border border-border hover:bg-secondary transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="md:hidden grid place-items-center w-9 h-9 rounded-full border border-border"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden container mt-2 animate-fade-in">
          <div className="glass rounded-2xl p-3 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm rounded-xl hover:bg-accent/80 active:bg-accent transition-all duration-300"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/Sateesh_Resume.pdf"
              download
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-4 py-3 text-sm rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:shadow-elevated active:scale-95 transition-all duration-300 mt-2"
            >
              <Download size={14} />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
