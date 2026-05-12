import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, ShieldCheck, Heart, Users, Award, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Plumbing Genius — Trusted Plumbers in Gauteng" },
      {
        name: "description",
        content:
          "Family-run plumbing business serving Johannesburg and Pretoria for over 15 years. Licensed, insured and obsessed with great workmanship.",
      },
      { property: "og:title", content: "About Plumbing Genius" },
      {
        property: "og:description",
        content: "15+ years of trusted plumbing service across Gauteng.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="py-16 lg:py-24 px-4 sm:px-6 bg-gradient-hero">
        <div className="mx-auto max-w-4xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Our story
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter mb-6 text-balance">
            Plumbing done with pride, precision and heart.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Plumbing Genius started in 2009 with a simple idea: South Africans deserve plumbers who
            arrive on time, charge fairly and fix things properly the first time. Fifteen years and
            10,000+ jobs later, we're still that same team — just with a few more vans on the road.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Reliability",
              body: "We show up when we say we will. Always.",
            },
            {
              icon: Award,
              title: "Expertise",
              body: "PIRB-licensed pros with continuous training.",
            },
            {
              icon: Heart,
              title: "Customer focus",
              body: "Your home is treated with care and respect.",
            },
          ].map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="p-8 rounded-2xl border border-border bg-card text-center"
              >
                <div className="size-14 mx-auto rounded-2xl bg-primary/10 text-primary grid place-items-center mb-4">
                  <Icon className="size-7" />
                </div>
                <h3 className="font-extrabold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 bg-muted/30">
        <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Wrench, value: "15+", label: "Years in business" },
            { icon: Users, value: "10,000+", label: "Happy customers" },
            { icon: BadgeCheck, value: "100%", label: "PIRB licensed" },
            { icon: Award, value: "4.9★", label: "Google rating" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="p-6">
                <Icon className="size-7 text-primary mx-auto mb-3" />
                <div className="text-3xl font-extrabold">{s.value}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">Ready when you are.</h2>
        <p className="text-muted-foreground mb-8">Get a free quote in under a minute.</p>
        <Button asChild size="lg" className="rounded-full font-bold">
          <Link to="/contact">Get a quote</Link>
        </Button>
      </section>
    </>
  );
}
