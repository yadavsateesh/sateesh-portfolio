export const Footer = () => {
  return (
    <footer className="border-t border-border/60 py-8 px-6">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Sateesh Yadav. Crafted with care.</div>
        <div className="font-mono text-xs">Backend Developer · Laravel Specialist</div>
      </div>
    </footer>
  );
};
