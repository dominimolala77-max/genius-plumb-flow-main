import { Link } from "@tanstack/react-router";
import { Phone, Menu, X, Droplet } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/" as const, label: "Home" },
  { to: "/services" as const, label: "Services" },
  { to: "/about" as const, label: "About" },
  { to: "/gallery" as const, label: "Gallery" },
  { to: "/blog" as const, label: "Blog" },
  { to: "/contact" as const, label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-lg bg-gradient-primary text-primary-foreground grid place-items-center shadow-elegant">
            <Droplet className="size-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            Plumbing<span className="text-primary">Genius</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-semibold text-foreground/70 hover:text-primary transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-center gap-2 text-sm font-bold text-primary"
          >
            <Phone className="size-4" /> {SITE.phoneDisplay}
          </a>
          <Button asChild size="sm" className="rounded-full font-bold">
            <Link to="/contact">Get Quote</Link>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden size-9 grid place-items-center rounded-md border border-border"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-md text-sm font-semibold hover:bg-muted"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-3 border-t border-border mt-2">
              <Button asChild variant="outline" className="flex-1">
                <a href={`tel:${SITE.phoneTel}`}>
                  <Phone className="size-4" /> Call
                </a>
              </Button>
              <Button asChild className="flex-1">
                <Link to="/contact" onClick={() => setOpen(false)}>
                  Get Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
