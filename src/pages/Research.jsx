import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./style/Research.css";

import Hero from "../assets/research/hero-banner.png";
import researchImage from "../assets/research/RnD.jpg";

import { RESEARCH_FIELDS } from "./data/researchFields";

// Cards use the shared research field content (title, desc, card image)
const RESEARCH = RESEARCH_FIELDS.map((f) => ({
  slug: f.slug,
  title: f.title,
  image: f.cardImage,
  desc: f.desc,
}));

export default function Research() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    reveals.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="research-page">
      {/* HERO BANNER */}
      <section
        className="research-hero"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="research-hero-overlay">
          <h1>Research</h1>

          <p>
            CWIL integrates scientific research, engineering expertise,
            geospatial intelligence, artificial intelligence, and innovative
            technologies to address complex water-related challenges in Cambodia
            and beyond.
          </p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="research-section">
        <div className="container">
          <div className="research-overview-grid reveal">
            <div className="research-overview-content">
              <span className="section-kicker">What We Do</span>
              <h2>Research & Development</h2>
              <p>
                CWIL integrates scientific research, engineering expertise,
                geospatial intelligence, artificial intelligence, and innovative
                technologies to address complex water-related challenges in
                Cambodia and beyond.
              </p>

              <p>
                We combine hydrological science, environmental engineering,
                satellite observations, geospatial technologies, and data-driven
                approaches to support sustainable development and evidence-based
                decision-making.
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="research-overview-image">
              <img src={researchImage} alt="Research and Development" />
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH FIELDs */}
      <section className="research-fields-section">
        <div className="container">
          <div className="research-section-header reveal">
            <span className="section-kicker">Our Focus</span>
            <h2>Research Fields</h2>
            <p>
              CWIL integrates scientific research, engineering expertise,
              geospatial intelligence, artificial intelligence, and innovative
              technologies to address complex water-related challenges in
              Cambodia and beyond.
            </p>
          </div>

          <div className="fields-grid">
            {RESEARCH.map((field) => (
              <div key={field.title} className="fields-card reveal">
                <Link
                  to={`/Research/${field.slug}`}
                  className="fields-card-image"
                >
                  <img src={field.image} alt={field.title} />
                </Link>

                <Link
                  to={`/Research/${field.slug}`}
                  className="fields-title-link"
                >
                  <h4>{field.title}</h4>
                </Link>

                <p>{field.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
