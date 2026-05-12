import { Link } from "@tanstack/react-router";
import { Droplet, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-9 rounded-lg bg-gradient-primary grid place-items-center">
              <Droplet className="size-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-extrabold tracking-tight">
              Plumbing<span className="text-primary-glow">Genius</span>
            </span>
          </div>
          <p className="text-sm text-background/60 leading-relaxed">
            Licensed, insured plumbing professionals serving Johannesburg & Pretoria with 24/7
            emergency response.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="size-9 grid place-items-center rounded-full bg-background/10 hover:bg-primary transition-colors"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href={SITE.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="size-9 grid place-items-center rounded-full bg-background/10 hover:bg-primary transition-colors"
            >
              <Youtube className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5 text-background/90">
            Services
          </h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li>
              <Link to="/services" className="hover:text-primary-glow">
                Emergency Plumbing
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary-glow">
                Geyser Repair & Install
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary-glow">
                Leak Detection
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary-glow">
                Drain Cleaning
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary-glow">
                Bathroom Renovations
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5 text-background/90">
            Company
          </h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li>
              <Link to="/about" className="hover:text-primary-glow">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-primary-glow">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-primary-glow">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary-glow">
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5 text-background/90">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li className="flex items-start gap-2">
              <Phone className="size-4 mt-0.5 shrink-0 text-primary-glow" />
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-primary-glow">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="size-4 mt-0.5 shrink-0 text-primary-glow" />
              <a href={`mailto:${SITE.email}`} className="hover:text-primary-glow break-all">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-4 mt-0.5 shrink-0 text-primary-glow" />
              <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-background/50">
          <p>&copy; {new Date().getFullYear()} Plumbing Genius. All rights reserved.</p>
          <p>PIRB Registered · Fully Insured · 24/7 Emergency</p>
        </div>
      </div>
    </footer>
  );
}
