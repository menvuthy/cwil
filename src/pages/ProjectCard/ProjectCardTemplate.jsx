import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./style/ProjectCard.css";
import { FaLink } from "react-icons/fa";
import {
  FacebookShareButton,
  LinkedinShareButton,
  FacebookIcon,
  LinkedinIcon,
} from "react-share";

/**
 * Shared layout for project detail pages (same structure as KankaiRiver.jsx).
 *
 * project = {
 *   title, period, heroImage,
 *   overview: [paragraph, ...], overviewImage,
 *   summary: [{ label, value }, ...],
 *   activities: [..], outputs: [..],
 *   introduction: [paragraph, ...],
 *   goalsIntro, goals: [..],
 *   methodology: [paragraph, ...], methodologyImage?, methodologyCaption?,
 *   findings?: [{ heading, text, image? }, ...],
 *   gallery?: [image, ...],
 * }
 */
function ClickableImage({ src, alt = "", onOpen }) {
  return (
    <img
      src={src}
      alt={alt}
      onClick={() => onOpen(src)}
      className="clickable-image"
    />
  );
}

export default function ProjectCardTemplate({ project }) {
  const { pathname } = useLocation();
  const shareUrl = `https://cwil.vercel.app${pathname}`;
  const title = project.title;

  const [selectedImage, setSelectedImage] = useState(null);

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
      { threshold: 0.15 },
    );

    reveals.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <main className="projs-page">
      {/* HERO BANNER */}
      <section
        className="projs-hero"
        style={{ backgroundImage: `url(${project.heroImage})` }}
      >
        <div className="projs-hero-overlay">
          <h2>{project.title}</h2>
          <p>{project.period}</p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="projs-section">
        <div className="container">
          <div className="projs-overview-grid reveal">
            <div className="projs-overview-content">
              <span className="section-kicker">Project Overview</span>
              {project.overview.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

            <div className="projs-overview-image">
              <ClickableImage onOpen={setSelectedImage} src={project.overviewImage} alt={project.title} />
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL */}
      <section className="proj-detail-section reveal">
        <div className="container">
          <div className="proj-detail-layout">
            {/* LEFT SIDEBAR */}
            <aside className="proj-sidebar">
              <h3>Project Summary</h3>

              <div className="summary-grid">
                {project.summary.map((row) => (
                  <div className="summary-row" key={row.label}>
                    <span>{row.label}</span>
                    <strong>{row.value}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-block">
                <h4>Activities</h4>
                <ul className="summary-list">
                  {project.activities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="summary-block">
                <h4>Key Outputs</h4>
                <ul className="summary-list">
                  {project.outputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="share-links">
                <span className="share-label">Share this post:</span>

                <FacebookShareButton url={shareUrl} quote={title}>
                  <FacebookIcon size={36} round />
                </FacebookShareButton>

                <LinkedinShareButton url={shareUrl} title={title}>
                  <LinkedinIcon size={36} round />
                </LinkedinShareButton>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(shareUrl);
                    alert("Link copied!");
                  }}
                  aria-label="Copy Link"
                >
                  <FaLink />
                </button>
              </div>
            </aside>

            {/* RIGHT CONTENT */}
            <div className="proj-content">
              <section>
                <h3>Introduction</h3>
                {project.introduction.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </section>

              <section>
                <h3>Project Goals</h3>
                {project.goalsIntro && <p>{project.goalsIntro}</p>}
                <ul>
                  {project.goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Methodology</h3>
                {project.methodology.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}

                {project.methodologyImage && (
                  <>
                    <ClickableImage onOpen={setSelectedImage} src={project.methodologyImage} />
                    {project.methodologyCaption && (
                      <figcaption>{project.methodologyCaption}</figcaption>
                    )}
                  </>
                )}
              </section>

              {project.findings?.length > 0 && (
                <section>
                  <h3>Key Findings</h3>
                  {project.findings.map((f) => (
                    <React.Fragment key={f.heading}>
                      <h4>{f.heading}</h4>
                      <p>{f.text}</p>
                      {f.image && <ClickableImage onOpen={setSelectedImage} src={f.image} />}
                    </React.Fragment>
                  ))}
                </section>
              )}

              {project.gallery?.length > 0 && (
                <section>
                  <h3>Project Gallery</h3>
                  <div className="gallery-grid">
                    {project.gallery.map((img, i) => (
                      <ClickableImage onOpen={setSelectedImage} key={i} src={img} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <img
            src={selectedImage}
            alt="Fullscreen"
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
        </div>
      )}
    </main>
  );
}
