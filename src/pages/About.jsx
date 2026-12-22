import React, { useEffect } from "react";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";
import "./style/About.css";

import aboutHero from "../assets/about-us/hero-bg.jpg";

import menPhoto from "../assets/about-us/vuthy.png";
import member1Photo from "../assets/about-us/phanna.jpg";
import member2Photo from "../assets/about-us/vatey.jpg";
import member3Photo from "../assets/about-us/por-y.jpg";
import member4Photo from "../assets/about-us/hongchhay.jpg";
import member5Photo from "../assets/about-us/bora.jpg";

import videoFile from "../assets/about-us/dsi-intro-video.mp4";
import videoThumbnail from "../assets/about-us/video-thumb.png";

const TEAM_MEMBERS = [
  {
    image: menPhoto,
    name: "Men Vuthy",
    native: "ម៉ែន វុឌ្ឍី",
    role: "Researcher (TL)",
    education: "PhD Student (D1), Civil Eng, The University of Tokyo, Japan",
    work: "Nippon Koei Co Ltd., Tokyo, Japan",
    specialties: [
      "Flood Modeling, Risk & Damage Assessment",
      "Hydropower Potential Assessment & Inventory",
      "GIS & Satellite Image Analysis",
      "Climate Change Impact Assessment",
      "Machine Learning for Water System",
    ],
  },

  {
    image: member1Photo,
    name: "Ly Sophanna",
    native: "លី សុផាន់ណា",
    role: "Researcher",
    education: "PhD, Civil Eng, Institute of Science Tokyo, Japan",
    work: "Ministry of Environment (MOE), Cambodia",
    specialties: [
      "Hydrology & flood analysis",
      "Water resources engineering",
      "Hydropower planning",
      "GIS & remote sensing",
      "Machine learning for water systems",
    ],
  },

  {
    image: member2Photo,
    name: "Thorn Watvatey",
    native: "ថន វត្តវត្តី",
    role: "Researcher",
    education: "Bachelor, Water and Environmental Eng, ITC",
    work: "Phnom Penh Water Supply Authority (PPWSA), Cambodia",
    specialties: [
      "Hydrology & flood analysis",
      "Water resources engineering",
      "Hydropower planning",
      "GIS & remote sensing",
      "Machine learning for water systems",
    ],
  },

  {
    image: member3Photo,
    name: "Chheng Por Y",
    native: "ឆេង ប៉ោអ៊ី",
    role: "Researcher",
    education: "Master, Water Resources Eng, Hohai University, China",
    // work: "Nippon Koei Co Ltd., Tokyo, Japan",
    specialties: [
      "Hydrology & flood analysis",
      "Water resources engineering",
      "Hydropower planning",
      "GIS & remote sensing",
      "Machine learning for water systems",
    ],
  },

  {
    image: member4Photo,
    name: "Chheng Hongchhay",
    native: "ឆេង ហុងឆាយ",
    role: "Researcher",
    education: "Bachelor, Geo-resources and Geotechnical Eng., ITC ",
    work: "Ministry of Post and Telecommunications (MPTC), Cambodia",
    specialties: [
      "Remote Sensing Analyst and Application ",
      "GIS and Satellite Image Analysis ",
    ],
  },

  {
    image: member5Photo,
    name: "Kao Chanbora",
    native: "កៅ ច័ន្ទបូរ៉ា",
    role: "Researcher",
    education:
      "Master , Water and Environmental Eng, ITC & Paul Sabatier University, France",
    work: "Phnom Penh Water Supply Authority (PPWSA), Cambodia",
    specialties: [
      "Hydrology & Water Resources",
      "Urban Flood Modeling and Assessment",
    ],
  },
];

const VALUES = [
  {
    title: "Scientific Excellence",
    desc: "We apply rigorous methods, transparent analysis, and evidence-based approaches in every research and engineering activity.",
  },
  {
    title: "Innovation",
    desc: "We integrate emerging technologies, geospatial intelligence, artificial intelligence, and modern engineering tools to solve complex water challenges.",
  },
  {
    title: "Collaboration",
    desc: "We work across disciplines and with researchers, institutions, development partners, and communities to create meaningful impact.",
  },
  {
    title: "Sustainable Impact",
    desc: "We aim to transform scientific knowledge into practical solutions that support resilient communities and sustainable development.",
  },
];

export default function About() {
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
    <main className="about-page">
      {/* HERO BANNER */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${aboutHero})` }}
      >
        <div className="about-hero-overlay">
          {/* <span className="about-hero-tag">About CWIL</span> */}
          <h1>About Us</h1>

          <p>
            Learn more about CWIL, Our Team, Our Mission & Vision, and Our
            Values
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-section who-section">
        <div className="container">
          <div className="about-section-header reveal">
            <span className="section-kicker">Who We Are</span>

            <h2>Cambodia Water Intelligence Lab</h2>
          </div>

          <div className="who-grid reveal">
            {/* LEFT CONTENT */}
            <div className="who-content">
              {/* <h3>About CWIL</h3> */}

              <p>
                Cambodia Water Intelligence Lab (CWIL) is an independent applied
                research and engineering laboratory dedicated to advancing
                science-based and data-driven water solutions.
              </p>

              <p>
                Our work integrates hydrology, environmental engineering, remote
                sensing, geospatial technologies, and artificial intelligence to
                address complex challenges in water resources, flood management,
                hydropower development, and climate resilience.
              </p>

              <p>
                By combining scientific research with practical engineering
                applications, CWIL contributes to informed decision-making and
                sustainable development in Cambodia and beyond.
              </p>
            </div>

            {/* RIGHT VIDEO */}

            <div className="who-video">
              <video
                controls
                preload="metadata"
                poster={videoThumbnail}
                src={videoFile}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TEAM MEMBERS */}

      <section className="about-section team-members-section">
        <div className="container">
          <div className="about-section-header reveal">
            <span className="section-kicker">Our People</span>

            <h2>Team Members</h2>

            <p>
              CWIL brings together multidisciplinary expertise in hydrology,
              geospatial technologies, artificial intelligence, remote sensing,
              and water-related engineering.
            </p>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <div className="team-card reveal" key={member.name}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-photo"
                />

                <div className="team-content">
                  <h4>
                    {member.name}
                    {member.native && (
                      <span className="team-native" lang="km">
                        {" "}
                        ({member.native})
                      </span>
                    )}
                  </h4>
                  <span className="team-role">{member.role}</span>

                  {(member.education || member.work) && (
                    <div className="team-background">
                      {member.education && (
                        <p className="team-education">
                          <FaGraduationCap aria-hidden="true" />
                          <span>{member.education}</span>
                        </p>
                      )}

                      {member.work && (
                        <p className="team-education">
                          <FaBriefcase aria-hidden="true" />
                          <span>{member.work}</span>
                        </p>
                      )}
                    </div>
                  )}

                  <ul className="team-specialties">
                    {member.specialties.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-section mv-section">
        <div className="container">
          <div className="about-section-header reveal">
            <span className="section-kicker">Direction</span>
            <h2>Mission & Vision</h2>
            <p>
              Our mission defines how CWIL works today, while our vision shapes
              the long-term contribution we aim to make in Cambodia and the
              wider region.
            </p>
          </div>

          <div className="mv-grid">
            <div className="mv-card reveal">
              <span className="mv-label">Mission</span>
              <h4>Advancing Water Solutions Through Science</h4>
              <p>
                To advance water solutions through scientific research,
                engineering knowledge, geospatial intelligence, and innovation,
                contributing to resilient communities and sustainable
                development.
              </p>
            </div>

            <div className="mv-card reveal">
              <span className="mv-label">Vision</span>
              <h4>Becoming a Regional Water Intelligence Lab</h4>
              <p>
                To become a leading research and innovation laboratory in
                Southeast Asia, recognized for scientific excellence, practical
                impact, and data-driven solutions in water and environmental
                management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-section values-section">
        <div className="container">
          <div className="about-section-header reveal">
            <span className="section-kicker">What Guides Us</span>
            <h2>Core Values</h2>
            <p>
              These principles guide how CWIL conducts research, develops
              solutions, and collaborates with partners.
            </p>
          </div>

          <div className="values-grid">
            {VALUES.map((value, index) => (
              <div className="value-card reveal" key={value.title}>
                <span className="value-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
