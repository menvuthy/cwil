import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_1.png";
import OverviewImage from "../../assets/research/field/field_1.png";

const PROJECT = {
  title:
    "The Project for Building Climate Resilient and Safer Islands in the Maldives",
  period: "Apr 2022 ~ Dec 2025",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The project aimed to enhance the climate resilience and safety of vulnerable islands in the Maldives through climate-adaptive infrastructure, coastal protection measures, and disaster risk reduction strategies.",
    "It supported sustainable island development by addressing risks associated with sea-level rise, coastal erosion, flooding, and extreme weather events.",
  ],
  summary: [
    { label: "Country", value: "Maldives" },
    { label: "Period", value: "Apr 2022 – Dec 2025" },
    {
      label: "Client",
      value: "JICA / Ministry of Environment, Climate Change and Technology",
    },
    { label: "Project Type", value: "Technical Cooperation" },
    { label: "Position", value: "GIS / Satellite Image Analyst" },
    { label: "Theme", value: "Coastal Monitoring" },
  ],
  activities: [
    "AI-based Coastal Monitoring",
    "Shoreline Change Analysis",
    "Land Cover & Coral Reef Mapping",
    "Training & Capacity Development",
  ],
  outputs: [
    "Satellite-based Coastal Monitoring System",
    "Shoreline Change Maps",
    "Training for Local Stakeholders",
    "Technical Reports",
  ],
  introduction: [
    "The low-lying islands of the Maldives are among the most exposed places on Earth to sea-level rise and coastal erosion. Monitoring shoreline change across many remote islands with field surveys alone is costly and slow.",
    "Satellite remote sensing combined with AI offers a practical way to track coastal change regularly and support risk-informed island planning.",
  ],
  goalsIntro: "The GIS and satellite component aimed to:",
  goals: [
    "Monitor shoreline change and coastal erosion with satellite imagery.",
    "Map land cover dynamics and coral reef conditions.",
    "Support coastal risk assessment and island management.",
    "Build local capacity to operate the monitoring system.",
  ],
  methodology: [
    "AI-based coastal monitoring systems were developed using Landsat and Sentinel-2 imagery to assess shoreline change, coastal erosion, land cover dynamics, and coral reef conditions. A clustering-based method for automatic shoreline extraction in South Maldives was presented at APAC 2023 in Kyoto.",
    "Technical training was conducted for stakeholders on coastal monitoring and risk-informed planning, and local technical teams were supervised to ensure sustainable operation of the monitoring systems.",
  ],
};

export default function MaldivesClimateResilience() {
  return <ProjectCardTemplate project={PROJECT} />;
}
