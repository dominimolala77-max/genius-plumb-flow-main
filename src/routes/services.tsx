import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services-data";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Plumbing Services in Joburg & Pretoria — Plumbing Genius" },
      {
        name: "description",
        content:
          "Full list of residential & commercial plumbing services: emergency repairs, geysers, leak detection, drains, renovations and more.",
      },
      { property: "og:title", content: "Our Plumbing Services" },
      {
        property: "og:description",
        content: "Everything from a leaky tap to a full re-pipe — handled by licensed pros.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="py-16 lg:py-24 px-4 sm:px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Services
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter mb-4 text-balance">
            Every plumbing job, done right.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Residential and commercial plumbing across Gauteng. Honest quotes, clean workmanship,
            fully guaranteed.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.slug}
                className="p-7 rounded-2xl border border-border bg-card hover:shadow-elegant hover:border-primary transition-all"
              >
                <div
                  className={`size-12 rounded-xl grid place-items-center mb-4 ${
                    svc.highlight ? "bg-emergency/10 text-emergency" : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{svc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{svc.blurb}</p>
                <Link
                  to="/contact"
                  className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Request a quote <ArrowRight className="size-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-foreground text-background p-10 lg:p-14 text-center">
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">Not sure what you need?</h2>
          <p className="text-background/70 max-w-lg mx-auto mb-8">
            Send us a quick message — we'll diagnose, quote and book a visit.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg" className="rounded-full font-bold">
              <Link to="/contact">Get a free quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full font-bold border-background/30 text-background hover:bg-background hover:text-foreground"
            >
              <a href={`tel:${SITE.phoneTel}`}>
                <Phone className="size-4" /> Call us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
