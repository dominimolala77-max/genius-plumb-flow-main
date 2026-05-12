import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services-data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Plumbing Genius — Get a Free Quote" },
      {
        name: "description",
        content:
          "Request a free plumbing quote, book a service, or call us 24/7 for emergencies in Joburg & Pretoria.",
      },
      { property: "og:title", content: "Contact Plumbing Genius" },
      { property: "og:description", content: "Get a free quote or book a plumber today." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  email: z.string().trim().email("Invalid email").max(120).optional().or(z.literal("")),
  service: z.string().max(60).optional(),
  message: z.string().trim().max(1000).optional(),
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      service: parsed.data.service || null,
      message: parsed.data.message || null,
      source: "contact_form",
    });
    setSubmitting(false);
    if (error) {
      console.error(error);
      toast.error("Something went wrong. Please call us directly.");
      return;
    }
    setDone(true);
    toast.success("Thanks! We'll be in touch shortly.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <>
      <section className="py-16 lg:py-20 px-4 sm:px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Contact
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter mb-3">
            Get a free quote
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Fill in the form, call us, or message on WhatsApp. We respond within minutes.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-[1.4fr_1fr] gap-10">
          <div className="bg-card border border-border rounded-3xl p-7 lg:p-10 shadow-card">
            {done ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto rounded-full bg-primary/10 text-primary grid place-items-center mb-4">
                  <MessageCircle className="size-8" />
                </div>
                <h2 className="text-2xl font-extrabold mb-2">Message received!</h2>
                <p className="text-muted-foreground mb-6">
                  Our team will be in touch shortly. For emergencies, call us right away.
                </p>
                <Button asChild className="rounded-full font-bold">
                  <a href={`tel:${SITE.phoneTel}`}>
                    <Phone className="size-4" /> {SITE.phoneDisplay}
                  </a>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      maxLength={80}
                      placeholder="Your name"
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      required
                      type="tel"
                      maxLength={20}
                      placeholder="082 123 4567"
                      className="mt-1.5"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={120}
                    placeholder="you@example.com"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="service">Service needed</Label>
                  <select
                    id="service"
                    name="service"
                    className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="other">Other / not sure</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    maxLength={1000}
                    rows={5}
                    placeholder="Tell us about the issue…"
                    className="mt-1.5"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full rounded-full font-bold"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </Button>
              </form>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-foreground text-background rounded-2xl p-7">
              <h3 className="font-extrabold text-lg mb-5">Talk to us right now</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="flex items-center gap-3 hover:text-primary-glow"
                >
                  <div className="size-10 rounded-full bg-background/10 grid place-items-center">
                    <Phone className="size-4" />
                  </div>
                  <div>
                    <div className="text-xs text-background/60 uppercase tracking-widest">Call</div>
                    <div className="font-bold">{SITE.phoneDisplay}</div>
                  </div>
                </a>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-primary-glow"
                >
                  <div className="size-10 rounded-full bg-whatsapp/20 grid place-items-center text-whatsapp">
                    <MessageCircle className="size-4" />
                  </div>
                  <div>
                    <div className="text-xs text-background/60 uppercase tracking-widest">
                      WhatsApp
                    </div>
                    <div className="font-bold">Chat with a plumber</div>
                  </div>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 hover:text-primary-glow"
                >
                  <div className="size-10 rounded-full bg-background/10 grid place-items-center">
                    <Mail className="size-4" />
                  </div>
                  <div>
                    <div className="text-xs text-background/60 uppercase tracking-widest">
                      Email
                    </div>
                    <div className="font-bold break-all">{SITE.email}</div>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-background/10 grid place-items-center">
                    <MapPin className="size-4" />
                  </div>
                  <div>
                    <div className="text-xs text-background/60 uppercase tracking-widest">
                      Based in
                    </div>
                    <div className="font-bold">{SITE.address}</div>
                    <div className="text-xs text-background/60 mt-0.5">{SITE.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border aspect-square">
              <iframe
                src={SITE.mapEmbed}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our service area"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
