import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { POSTS } from "@/lib/services-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Plumbing Tips & Resources — Plumbing Genius Blog" },
      {
        name: "description",
        content:
          "Helpful plumbing advice for South African homeowners — leak prevention, geyser tips, and emergency how-tos.",
      },
      { property: "og:title", content: "Plumbing Genius Blog" },
      { property: "og:description", content: "Practical plumbing tips and guides." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <>
      <section className="py-16 lg:py-24 px-4 sm:px-6 bg-gradient-hero">
        <div className="mx-auto max-w-4xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Resources
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter mb-4">
            Plumbing tips & guides
          </h1>
          <p className="text-lg text-muted-foreground">
            Practical advice from our team to help you avoid costly problems.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-6">
          {POSTS.map((post) => (
            <article
              key={post.slug}
              className="group p-7 rounded-2xl border border-border bg-card hover:shadow-elegant hover:border-primary transition-all"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Calendar className="size-3.5" />{" "}
                {new Date(post.date).toLocaleDateString("en-ZA", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <h2 className="text-xl font-extrabold mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{post.excerpt}</p>
              <Link
                to="/contact"
                className="text-sm font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Read more <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
