import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Star,
  ShieldCheck,
  Clock,
  BadgeCheck,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { SERVICES, STATS, TESTIMONIALS } from "@/lib/services-data";
import heroImg from "@/assets/hero-plumber.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Plumbing Genius — Expert Plumbers in Joburg & Pretoria | 24/7 Emergency" },
      {
        name: "description",
        content:
          "Trusted plumbers across Gauteng. Burst pipes, geysers, leaks, drains and renovations — fast response, fair pricing, fully guaranteed.",
      },
      { property: "og:title", content: "Plumbing Genius — Expert Plumbers" },
      {
        property: "og:description",
        content: "24/7 emergency plumbing across Joburg & Pretoria. Licensed and insured.",
      },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.65_0.16_245/0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-20 lg:pt-20 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <span className="size-2 rounded-full bg-primary animate-pulse" /> Trusted by 10,000+
              South Africans
            </div>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tighter leading-[0.95] text-balance">
              Expert plumbing.
              <br />
              <span className="text-primary">Genius results.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl text-pretty">
              Fast, reliable plumbing for homes & businesses across Johannesburg and Pretoria.
              Licensed technicians on call 24/7 for any emergency.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full font-bold shadow-elegant">
                <a href={`tel:${SITE.phoneTel}`}>
                  <Phone className="size-4" /> Call {SITE.phoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full font-bold">
                <Link to="/contact">
                  Get Free Quote <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="rounded-full font-bold bg-whatsapp hover:bg-whatsapp/90 text-white"
              >
                <a href={SITE.whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary" /> PIRB licensed
              </div>
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-primary" /> Fully insured
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="size-4 text-primary" /> 24/7 dispatch
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={heroImg}
              alt="Professional plumber from Plumbing Genius next to copper piping"
              width={1280}
              height={1280}
              className="w-full aspect-square object-cover rounded-3xl shadow-elegant"
            />
            <div className="absolute -bottom-6 -left-6 bg-card p-5 rounded-2xl shadow-card border border-border hidden sm:block">
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
                Avg. arrival
              </div>
              <div className="text-3xl font-extrabold tracking-tight">45 min</div>
              <div className="text-xs text-muted-foreground">across Joburg North</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-card border border-border flex items-center gap-3">
              <div className="size-10 rounded-full bg-yellow-100 grid place-items-center">
                <Star className="size-5 text-yellow-500 fill-yellow-500" />
              </div>
              <div>
                <div className="text-sm font-extrabold">4.9 / 5</div>
                <div className="text-[11px] text-muted-foreground">Google reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-primary">{s.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                What we do
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                Professional plumbing solutions
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl">
                Residential and commercial expertise — from a leaky tap to a full re-pipe.
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-full font-bold w-fit">
              <Link to="/services">
                All services <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.slice(0, 8).map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.slug}
                  to="/services"
                  className="group p-6 rounded-2xl border border-border bg-card hover:border-primary hover:shadow-elegant transition-all"
                >
                  <div
                    className={`size-12 rounded-xl grid place-items-center mb-4 transition-colors ${
                      svc.highlight
                        ? "bg-emergency/10 text-emergency group-hover:bg-emergency group-hover:text-emergency-foreground"
                        : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    }`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-bold mb-1.5">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.blurb}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 px-4 sm:px-6 bg-gradient-to-b from-muted/30 to-background">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Why choose us
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-8">
              The Genius difference
            </h2>
            <div className="space-y-7">
              {[
                {
                  icon: BadgeCheck,
                  title: "Licensed & insured",
                  body: "PIRB-registered plumbers, R5m public liability cover, every technician background-checked.",
                },
                {
                  icon: Clock,
                  title: "Upfront fixed pricing",
                  body: "We quote per job, not per hour. No surprise charges, ever.",
                },
                {
                  icon: ShieldCheck,
                  title: "Workmanship guarantee",
                  body: "12-month warranty on every repair. If it breaks again, we fix it free.",
                },
                {
                  icon: Star,
                  title: "5-star service",
                  body: "4.9/5 average across 1,200+ Google reviews from happy customers.",
                },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="flex gap-5">
                    <div className="size-12 shrink-0 rounded-xl bg-primary/10 text-primary grid place-items-center">
                      <Icon className="size-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{f.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-card border border-border rounded-3xl p-8 shadow-card">
            <h3 className="font-extrabold text-xl mb-2">Where we work</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Mobile workshops stationed across Gauteng for rapid response.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {SITE.serviceAreas.map((a) => (
                <div key={a} className="flex items-center gap-2 text-sm font-medium">
                  <MapPin className="size-3.5 text-primary" /> {a}
                </div>
              ))}
            </div>
            <div className="aspect-video rounded-xl overflow-hidden border border-border">
              <iframe
                src={SITE.mapEmbed}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Service area map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Reviews
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
              What our customers say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-7 rounded-2xl border border-border bg-card shadow-card"
              >
                <div className="flex gap-0.5 text-yellow-500 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="size-10 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-primary text-primary-foreground p-10 lg:p-16 text-center shadow-elegant">
          <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Plumbing emergency?
          </h2>
          <p className="text-primary-foreground/90 max-w-xl mx-auto mb-8 text-lg">
            Don't wait for damage to spread. Call us now or book online — we'll be there fast.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full font-bold">
              <a href={`tel:${SITE.phoneTel}`}>
                <Phone className="size-4" /> {SITE.phoneDisplay}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="rounded-full font-bold bg-emergency hover:bg-emergency/90 text-emergency-foreground"
            >
              <Link to="/contact">Book a Plumber</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
