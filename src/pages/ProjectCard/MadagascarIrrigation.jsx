import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_7.png";
import OverviewImage from "../../assets/research/field/field_7.png";

const PROJECT = {
  title: "The Data Collection Survey on the Irrigation Sector in Madagascar",
  period: "Apr 2024 ~ Jul 2024",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The survey assessed the current status, challenges, and development needs of the irrigation sector in Madagascar to support sustainable agricultural development and food security.",
    "It evaluated irrigation infrastructure, water resources management, institutional capacity, and climate-related risks, and identified potential priority areas for future irrigation investment and development cooperation.",
  ],
  summary: [
    { label: "Country", value: "Madagascar" },
    { label: "Period", value: "Apr 2024 – Jul 2024" },
    { label: "Client", value: "JICA" },
    { label: "Project Type", value: "Data Collection Survey" },
    { label: "Position", value: "GIS / Satellite Image Analyst" },
    { label: "Theme", value: "Irrigation & GIS" },
  ],
  activities: [
    "Geospatial & Water System Analysis",
    "Basin Delineation",
    "GIS Data Management",
    "Satellite Image Procurement & Analysis",
  ],
  outputs: [
    "Basin & Drainage Network Maps",
    "Hydrological / Hydraulic GIS Database",
    "Satellite Image Specifications",
  ],
  introduction: [
    "Irrigated agriculture is central to food security in Madagascar, yet much of the infrastructure faces challenges in condition, management, and resilience to climate risks.",
    "Reliable geospatial information on river basins and water systems is a prerequisite for identifying where future irrigation investment can be most effective.",
  ],
  goalsIntro: "The GIS and satellite component aimed to:",
  goals: [
    "Characterize the geospatial conditions and water systems of target river basins.",
    "Provide basin analysis to support irrigation planning.",
    "Organize hydrological and hydraulic datasets for the survey team.",
    "Advise on suitable satellite imagery and analysis methods.",
  ],
  methodology: [
    "Topographic and hydrological data were analyzed to delineate basins and derive flow direction and flow accumulation for the target river basins.",
    "Hydrological and hydraulic datasets were managed in GIS to support technical work, and advice was provided on specifications for commercial satellite image purchase and analysis methods. Satellite imagery for the project was then analyzed and managed.",
  ],
};

export default function MadagascarIrrigation() {
  return <ProjectCardTemplate project={PROJECT} />;
}
