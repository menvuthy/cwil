import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_4.png";
import OverviewImage from "../../assets/research/field/field_4.png";

const PROJECT = {
  title:
    "Feasibility Study on Cascade Hydropower Plant Development in Sarawak, Malaysia",
  period: "Jun 2026 ~ Jul 2026",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "A feasibility study for the development of cascade hydropower plants in Sarawak, Malaysia, assessing hydropower potential, river basin characteristics, water resources availability, and site suitability.",
    "The study supported the identification of technically, environmentally, and economically viable hydropower opportunities to promote sustainable renewable energy generation and long-term energy security.",
  ],
  summary: [
    { label: "Country", value: "Malaysia" },
    { label: "Period", value: "Jun 2026 – Jul 2026" },
    { label: "Client", value: "J-Power" },
    { label: "Project Type", value: "Feasibility Study" },
    { label: "Position", value: "GIS / Hydropower Inventory" },
    { label: "Theme", value: "Hydropower" },
  ],
  activities: [
    "GIS & Python-based Site Screening",
    "DEM & Watershed Analysis",
    "River Profile Analysis",
    "Flow Duration Curve Analysis",
  ],
  outputs: [
    "Candidate Run-of-River Sites",
    "Intake & Powerhouse Locations",
    "Discharge & Power Potential Estimates",
    "Technical Reports",
  ],
  introduction: [
    "The Balui River Basin in Sarawak holds significant untapped hydropower potential. Developing a cascade of hydropower plants along the river system requires a systematic understanding of topography, river gradients, and flow availability.",
    "Reliable early-stage screening helps focus detailed investigations on the most promising sites, saving time and cost in project development.",
  ],
  goalsIntro: "The study aimed to:",
  goals: [
    "Identify potential run-of-river hydropower sites in the Balui River Basin.",
    "Determine technically feasible intake and powerhouse locations.",
    "Estimate hydropower discharge and generation potential.",
    "Screen candidate sites based on technical and performance criteria.",
  ],
  methodology: [
    "A GIS- and Python-based screening methodology was developed to systematically scan the river network for potential run-of-river sites. DEM, watershed, and river profile analyses were used to locate intake and powerhouse positions with sufficient head.",
    "Hydrological assessments using flow duration curve (FDC) analysis and the catchment area ratio method were applied to estimate design discharge at ungauged sites. Candidate sites were then evaluated and ranked against technical and performance criteria to support the feasibility study.",
  ],
};

export default function SarawakHydropower() {
  return <ProjectCardTemplate project={PROJECT} />;
}
