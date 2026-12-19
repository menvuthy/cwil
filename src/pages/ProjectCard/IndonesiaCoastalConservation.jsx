import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_9.png";
import OverviewImage from "../../assets/research/field/field_4.png";

const PROJECT = {
  title:
    "Information Collection and Confirmation Survey on the Indonesian Coastal Conservation Field",
  period: "Apr 2021 ~ Apr 2022",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The survey assessed current coastal conditions, key challenges, and development needs in coastal conservation areas in Indonesia.",
    "It evaluated coastal erosion, shoreline change, ecosystem conditions, climate-related risks, and existing coastal management practices to identify priority interventions for future coastal conservation and disaster risk reduction.",
  ],
  summary: [
    { label: "Country", value: "Indonesia" },
    { label: "Period", value: "Apr 2021 – Apr 2022" },
    { label: "Client", value: "JICA" },
    { label: "Project Type", value: "Data Collection Survey" },
    { label: "Position", value: "GIS / Satellite Image Analyst" },
    { label: "Theme", value: "Coastal Conservation" },
  ],
  activities: [
    "Land Cover Classification",
    "Time-series Change Detection",
    "Coastal Risk Mapping",
  ],
  outputs: [
    "Vegetation, Water & Built-up Maps",
    "Coastal Change Analysis",
    "Spatial Datasets & Maps",
  ],
  introduction: [
    "Indonesia has one of the longest coastlines in the world, and many coastal areas face erosion, ecosystem loss, and growing climate-related risks.",
    "Satellite-based analysis provides an efficient way to understand where and how coastlines are changing across large and remote areas.",
  ],
  goalsIntro: "The GIS and satellite component aimed to:",
  goals: [
    "Classify vegetation, water, and built-up areas in coastal regions.",
    "Detect coastal and land cover changes over time.",
    "Support coastal risk assessment and conservation planning.",
  ],
  methodology: [
    "GIS and satellite image analysis was conducted to classify vegetation, water, and built-up areas in coastal regions, followed by time-series change detection to assess coastal and land cover dynamics.",
    "The resulting spatial datasets, maps, and technical outputs supported coastal risk assessment and conservation planning.",
  ],
};

export default function IndonesiaCoastalConservation() {
  return <ProjectCardTemplate project={PROJECT} />;
}
