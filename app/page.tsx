import Image from "next/image";
import Link from "next/link";
import { AmbientShader } from "./components/ambient-shader";
import { JsonLd } from "./components/json-ld";

export const metadata = { alternates: { canonical: "/" } };

const projects = [
  {
    n: "01",
    name: "The Cedar House",
    type: "New build",
    place: "North Vancouver, BC",
    year: "2025",
    slug: "cedar-house",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=88",
  },
  {
    n: "02",
    name: "West 14th Renewal",
    type: "Whole-home renovation",
    place: "Vancouver, BC",
    year: "2024",
    slug: "west-14th-renewal",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=88",
  },
  {
    n: "03",
    name: "The Garden Annex",
    type: "Residential addition",
    place: "North Shore, BC",
    year: "2024",
    slug: "garden-annex",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=88",
  },
];

const services = [
  ["01", "Custom homes", "A clear process from first sketch to the final walkthrough."],
  ["02", "Whole-home renovations", "A thoughtful reworking of the spaces you already call home."],
  ["03", "Additions", "More room, carefully integrated with the architecture already there."],
];

export default function Home() {
  return (
    <main id="top">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: "Northline Build Co. — Website Concept",
          description:
            "Independent residential construction website concept by HK Labs. Fictional brand and illustrative content.",
          url: "https://northline-construction-website.vercel.app/",
          creator: {
            "@type": "Organization",
            name: "HK Labs",
            url: "https://hk-labs.vercel.app/",
          },
        }}
      />

      <div className="concept-bar">
        <span>INDEPENDENT WEBSITE CONCEPT</span>
        <span>FICTIONAL BRAND · ILLUSTRATIVE CONTENT</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-symbol" aria-hidden="true">
            N<span>↗</span>
          </span>
          <span className="brand-name">
            NORTHLINE
            <small>BUILD CO. · NORTH SHORE</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#approach">Approach</a>
          <a href="#services">What we build</a>
          <a className="nav-cta" href="#contact">
            Start a conversation ↗
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-photo" aria-hidden="true" />
        <AmbientShader />
        <div className="hero-shade" aria-hidden="true" />
        <div className="shell hero-content">
          <p className="eyebrow">Residential Construction · North Shore Concept</p>
          <h1>
            Made to feel like <em>it belongs.</em>
          </h1>
          <p className="hero-lede">
            Custom homes, whole-home renovations, and architectural additions
            framed around clear scope, calm communication, and durable craft.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              <span>Explore selected work</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="#services">
              <span>What we build</span>
            </a>
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="shell">
          <div className="section-kicker">
            <span>01 — APPROACH</span>
            <span>CLARITY BEFORE CONSTRUCTION</span>
          </div>
          <div className="approach-grid">
            <h2>
              Calm process.
              <br />
              Considered detail.
            </h2>
            <div>
              <p>
                Every residential project balances site conditions, light,
                budget discipline, and how a home is actually lived in. Good
                construction sites feel orderly because the decisions were made
                clearly before work started.
              </p>
              <p>
                This website concept demonstrates how a residential builder can
                present craft with modern restraint—pairing high-contrast
                editorial rhythm with interactive atmospheric depth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-kicker dark-kicker">
            <span>02 — SELECTED PROJECTS</span>
            <span>RESIDENTIAL · NORTH SHORE</span>
          </div>
          <div className="work-heading">
            <h2>
              Spaces with
              <br />
              <em>a sense of place.</em>
            </h2>
            <p>
              Every project begins with a different set of conditions. The
              response should be just as individual.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((p) => (
              <Link
                className="project-card"
                href={`/projects/${p.slug}`}
                key={p.slug}
              >
                <div className="project-photo">
                  <Image
                    src={p.image}
                    alt={`Residential architecture concept: ${p.name}`}
                    width={1500}
                    height={1100}
                    sizes="(max-width:760px) 100vw, 33vw"
                  />
                  <span className="project-number">{p.n}</span>
                  <span className="project-open">View project ↗</span>
                </div>
                <div className="project-caption">
                  <div>
                    <h3>{p.name}</h3>
                    <p>
                      {p.type} · {p.place}
                    </p>
                  </div>
                  <span>{p.year}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="concept-note">
            Illustrative portfolio concepts created for this independent website
            demonstration. These are not verified client commissions.
          </p>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="shell">
          <div className="section-kicker dark-kicker">
            <span>03 — WHAT WE BUILD</span>
            <span>FROM FIRST IDEA TO FINISHED SPACE</span>
          </div>
          <div className="services-layout">
            <h2>
              Built around
              <br />
              <em>the way you live.</em>
            </h2>
            <div className="service-list">
              {services.map(([n, t, d]) => (
                <article key={n}>
                  <span className="service-no">{n}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                  <span className="service-arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="materials-section">
        <div className="shell materials-grid">
          <div className="materials-photo" aria-hidden="true" />
          <div className="materials-copy">
            <p className="eyebrow">The details make the difference</p>
            <h2>
              Honest materials.
              <br />
              <em>Quiet confidence.</em>
            </h2>
            <p>
              Timber that will age well. Stone with texture. Joinery that feels
              right in the hand. We look for details that give a home its
              character without competing for attention.
            </p>
            <a className="text-link" href="#contact">
              Discuss your project ↗
            </a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <p className="eyebrow">04 — START WITH A CONVERSATION</p>
          <h2>
            Have a place
            <br />
            in mind?
          </h2>
          <p>
            This is a fictional construction website concept, not an operating
            contractor. Contact HK Labs to discuss a similar website for your
            business.
          </p>
          <a
            className="button button-light"
            href="https://hakimtech.vercel.app/contact"
          >
            Discuss a similar website ↗
          </a>
          <small>
            Fictional contact details are intentionally not provided in this
            concept.
          </small>
        </div>
      </section>

      <footer className="site-footer shell">
        <div className="footer-top">
          <a className="brand" href="#top">
            <span className="brand-symbol" aria-hidden="true">
              N<span>↗</span>
            </span>
            <span className="brand-name">
              NORTHLINE
              <small>BUILD CO. · NORTH SHORE</small>
            </span>
          </a>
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
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
