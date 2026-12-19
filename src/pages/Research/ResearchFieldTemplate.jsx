import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./style/Field.css";

import Seo from "../components/Seo";
import { RESEARCH_FIELDS, getResearchField } from "../data/researchFields";
import { PROJECTS } from "../data/projects";

const SITE_URL = "https://cwil.vercel.app";

/**
 * Layout shared by all Research Field pages.
 * Content lives in src/pages/data/researchFields.js.
 */
export default function ResearchFieldTemplate({ slug }) {
  const field = getResearchField(slug);
  const [selectedImage, setSelectedImage] = useState(null);

  // Scroll-reveal animation (same pattern as the other pages)
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.15 },
    );
    reveals.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [slug]);

  // Lightbox: close with Escape, lock page scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelectedImage(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  if (!field) return null;

  const relatedProjects = field.relatedProjects
    .map((s) => PROJECTS.find((p) => p.slug === s))
    .filter(Boolean);

  const otherFields = RESEARCH_FIELDS.filter((f) => f.slug !== slug);

  return (
    <main className="field-page">
      <Seo
        title={field.title}
        description={field.desc}
        image={new URL(field.cardImage, SITE_URL).href}
        path={`/Research/${field.slug}`}
      />

      {/* 1. HERO */}
      <section
        className="field-hero"
        style={{ backgroundImage: `url(${field.heroImage})` }}
      >
        <div className="field-hero-overlay">
          <span className="field-hero-tag">Research Field</span>
          <h1>{field.title}</h1>
          <p>{field.tagline}</p>
        </div>
      </section>

      {/* 2. OVERVIEW */}
      <section className="field-section field-overview-section">
        <div className="container">
          <div className="field-overview-grid reveal">
            <div className="field-overview-content">
              <span className="section-kicker">Overview</span>
              <h2>{field.title}</h2>
              {field.overview.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

            <figure className="field-overview-image">
              <img
                src={field.overviewImage}
                alt={field.overviewCaption}
                className="clickable-image"
                onClick={() => setSelectedImage(field.overviewImage)}
              />
              <figcaption>{field.overviewCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. WHY IT MATTERS */}
      <section className="field-section field-challenges-section">
        <div className="container">
          <div className="field-section-header reveal">
            <span className="section-kicker">Why It Matters</span>
            <h2>Key Challenges</h2>
          </div>

          <div className="field-challenges-grid">
            {field.challenges.map((c, i) => (
              <div className="field-challenge-card reveal" key={c.title}>
                <span className="field-challenge-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO */}
      <section className="field-section">
        <div className="container">
          <div className="field-section-header reveal">
            <span className="section-kicker">What We Do</span>
            <h2>Our Capabilities</h2>
          </div>

          <div className="field-capabilities-grid">
            {field.capabilities.map(({ icon: Icon, title, text }) => (
              <div className="field-capability-card reveal" key={title}>
                <div className="field-capability-icon">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK */}
      <section className="field-section field-approach-section">
        <div className="container">
          <div className="field-section-header reveal">
            <span className="section-kicker">How We Work</span>
            <h2>Our Approach</h2>
          </div>

          <ol className="field-approach-steps reveal">
            {field.approach.map((step, i) => (
              <li className="field-approach-step" key={step.title}>
                <span className="field-step-num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FROM OUR WORK (optional) */}
      {field.figures.length > 0 && (
        <section className="field-section">
          <div className="container">
            <div className="field-section-header reveal">
              <span className="section-kicker">In Practice</span>
              <h2>Figures &amp; Examples</h2>
            </div>

            <div
              className={`field-figures-grid ${
                field.figures.length === 1 ? "single" : ""
              }`}
            >
              {field.figures.map((fig) => (
                <figure className="field-figure reveal" key={fig.caption}>
                  <img
                    src={fig.image}
                    alt={fig.caption}
                    className="clickable-image"
                    onClick={() => setSelectedImage(fig.image)}
                  />
                  <figcaption>{fig.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. TOOLS & DATA */}
      <section className="field-tools-band">
        <div className="container field-tools-inner reveal">
          <h3>Tools & Data</h3>
          <ul className="field-tools-list">
            {field.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. RELATED PROJECTS */}
      {relatedProjects.length > 0 && (
        <section className="field-section">
          <div className="container">
            <div className="field-section-header reveal">
              <span className="section-kicker">Applied Work</span>
              <h2>Related Projects</h2>
            </div>

            <div className="field-projects-grid">
              {relatedProjects.map((p) => (
                <Link
                  to={`/Projects/${p.slug}`}
                  className="field-project-card reveal"
                  key={p.slug}
                >
                  <div className="field-project-image">
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="field-project-body">
                    <span className="field-project-meta">
                      {p.country} · {p.year}
                    </span>
                    <h3>{p.title}</h3>
                    <span className="field-project-link">
                      View project <FaArrowRight />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. EXPLORE + CTA */}
      <section className="field-section field-explore-section">
        <div className="container">
          <div className="field-explore-grid reveal">
            <div className="field-explore-fields">
              <span className="section-kicker">Explore</span>
              <h2>Other Research Fields</h2>
              <ul>
                {otherFields.map((f) => (
                  <li key={f.slug}>
                    <Link to={`/Research/${f.slug}`}>
                      {f.title} <FaArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="field-cta">
              <h3>Working on a related challenge?</h3>
              <p>
                We collaborate with government agencies, development partners,
                consultants and researchers. Let&apos;s talk about how we can
                support your project.
              </p>
              <Link to="/Contact" className="field-cta-button">
                Contact Us <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="field-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Enlarged figure"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="field-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      )}
    </main>
  );
}
