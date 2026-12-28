import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { JsonLd } from "../../components/json-ld";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} — Northline Build Co.`,
    description: p.intro,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${p.name} — Northline Build Co.`,
      description: p.intro,
      images: [p.hero],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.findIndex((x) => x.slug === slug) + 1) % projects.length];

  return (
    <main id="top">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${p.name} — Concept Project`,
          description: p.intro,
          creator: {
            "@type": "Organization",
            name: "HK Labs",
            url: "https://hk-labs.vercel.app/",
          },
        }}
      />

      <div className="concept-bar">
        <span>INDEPENDENT WEBSITE CONCEPT</span>
        <span>FICTIONAL BRAND · ILLUSTRATIVE PROJECT</span>
      </div>

      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-symbol" aria-hidden="true">
            N<span>↗</span>
          </span>
          <span className="brand-name">
            NORTHLINE
            <small>BUILD CO. · NORTH SHORE</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#work">Selected work</Link>
          <Link href="/#approach">Approach</Link>
          <Link className="nav-cta" href="/#contact">
            Start a conversation ↗
          </Link>
        </nav>
      </header>

      <section className="detail-hero shell">
        <p className="eyebrow">
          PROJECT {p.number} / {p.year} · {p.location.toUpperCase()}
        </p>
        <h1>
          {p.name}
          <br />
          <em>{p.category.split(" · ")[0]}.</em>
        </h1>
        <p>{p.intro}</p>
        <div className="detail-meta">
          <span>{p.category}</span>
          <span>{p.location}</span>
          <span>{p.year}</span>
        </div>
      </section>

      <div className="detail-cover">
        <Image
          src={p.hero}
          alt={`${p.name} — illustrative project photography`}
          width={1800}
          height={1200}
          priority
          sizes="100vw"
        />
      </div>

      <section className="detail-story shell">
        <span className="section-index">THE PROJECT / {p.number}</span>
        <div className="story-copy">
          <h2>
            Thoughtful from
            <br />
            <em>the ground up.</em>
          </h2>
          <div className="story-block">
            <span>01 / THE BRIEF</span>
            <p>{p.brief}</p>
          </div>
          <div className="story-block">
            <span>02 / THE APPROACH</span>
            <p>{p.approach}</p>
          </div>
          <div className="story-block">
            <span>03 / THE OUTCOME</span>
            <p>{p.outcome}</p>
          </div>
        </div>
      </section>

      <section className="detail-gallery shell">
        {p.gallery.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${p.name} — illustrative detail ${i + 1}`}
            width={1400}
            height={1000}
            sizes="(max-width:700px) 100vw, 50vw"
          />
        ))}
      </section>

      <section className="detail-notes shell">
        <p className="eyebrow">DETAILS THAT MATTER</p>
        <ul>
          {p.details.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <p className="detail-disclaimer shell">
        This project is an illustrative portfolio concept. It is not a verified
        Northline commission or a representation of completed client work.
      </p>

      <section className="next-project">
        <span>CONTINUE EXPLORING</span>
        <Link href={`/projects/${next.slug}`}>
          {next.name} <b>↗</b>
        </Link>
      </section>

      <footer className="site-footer shell">
        <div className="footer-top">
          <Link className="brand" href="/">
            <span className="brand-symbol" aria-hidden="true">
              N<span>↗</span>
            </span>
            <span className="brand-name">
              NORTHLINE
              <small>BUILD CO. · NORTH SHORE</small>
            </span>
          </Link>
          <a
            className="studio-credit"
            href="https://hakimtech.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            A website concept by HK Labs ↗
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} · NORTHLINE BUILD CO.</span>
          <Link href="/">Back to home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
