import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import AdBanner from "./AdBanner";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Machado", href: "/?categoria=local" },
  { label: "Região", href: "/?categoria=regiao" },
  { label: "Minas Gerais", href: "/?categoria=minas_gerais" },
  { label: "Brasil", href: "/?categoria=brasil" },
  { label: "Mundo", href: "/?categoria=mundo" },
  { label: "Esporte", href: "/?categoria=esporte" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top banner ad */}
      <AdBanner position="top" className="bg-background py-2" />
      {/* Top bar */}
      <div className="metallic-dark py-1.5">
        <div className="container flex items-center justify-between">
          <span className="text-xs text-primary-foreground/70 font-body">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <Link
            to="/admin"
            className="text-xs text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors font-body"
          >
            Painel Admin
          </Link>
        </div>
      </div>

      {/* Logo */}
      <div className="metallic-gradient py-6 text-center border-b-4 border-accent">
        <Link to="/">
          <h1 className="text-4xl md:text-5xl font-serif font-black text-primary-foreground tracking-tight">
            Diário Machadense
          </h1>
          <p className="text-xs text-primary-foreground/70 tracking-[0.3em] uppercase mt-1 font-body">
            O jornal da cidade de Machado - MG
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="bg-card shadow-sm border-b border-border">
        <div className="container flex items-center justify-between">
          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="block px-5 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-primary hover:text-primary-foreground transition-colors font-body"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-3 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <ul className="md:hidden border-t border-border">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="block px-5 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-primary hover:text-primary-foreground transition-colors font-body border-b border-border"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
