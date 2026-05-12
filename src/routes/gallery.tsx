import { createFileRoute } from "@tanstack/react-router";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery — Plumbing Genius" },
      {
        name: "description",
        content:
          "See examples of our completed plumbing work — bathrooms, geysers, leak repairs and more.",
      },
      { property: "og:title", content: "Project Gallery" },
      { property: "og:description", content: "Real projects from Plumbing Genius across Gauteng." },
    ],
  }),
  component: GalleryPage,
});

const items = [
  {
    src: g1,
    alt: "Modern bathroom plumbing renovation in Sandton",
    title: "Full bathroom renovation",
    area: "Sandton",
  },
  {
    src: g2,
    alt: "New geyser installation with copper piping",
    title: "Geyser replacement",
    area: "Centurion",
  },
  {
    src: g3,
    alt: "Leak detection using thermal imaging",
    title: "Leak detection survey",
    area: "Bryanston",
  },
  { src: g1, alt: "Bathroom fixture installation", title: "Fixture upgrade", area: "Fourways" },
  { src: g2, alt: "Water heater install", title: "Solar geyser install", area: "Pretoria East" },
  { src: g3, alt: "Plumbing inspection", title: "Annual maintenance check", area: "Midrand" },
];

function GalleryPage() {
  return (
    <>
      <section className="py-16 lg:py-24 px-4 sm:px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Our work
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter mb-4">
            Project gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A look at recent projects across Joburg and Pretoria.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <figure
              key={i}
              className="group rounded-2xl overflow-hidden border border-border bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <figcaption className="p-5">
                <div className="font-bold">{item.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{item.area}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
