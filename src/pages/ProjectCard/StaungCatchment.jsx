import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_6.png";
import OverviewImage from "../../assets/research/field/field_6.png";

const PROJECT = {
  title:
    "Catchment Assessment for Water Supply Utilities for Staung District, Kampong Thom Province, Cambodia",
  period: "Jan 2023 ~ Feb 2023",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Assessment of catchment conditions and water resources availability for the development of sustainable water supply utilities in Staung District, Kampong Thom Province.",
    "The project evaluated watershed characteristics, water availability, environmental conditions, and climate-related risks to support water security and resilient water supply planning.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Period", value: "Jan 2023 – Feb 2023" },
    { label: "Client", value: "World Bank, Cambodia" },
    { label: "Project Type", value: "Technical Cooperation" },
    { label: "Position", value: "GIS / Satellite Image Analyst" },
    { label: "Theme", value: "Water Resources" },
  ],
  activities: [
    "Seasonal Paddy Mapping",
    "MODIS Land Cover Classification",
    "Machine Learning",
    "Time-series Analysis (2016–2022)",
  ],
  outputs: [
    "Single- & Double-cropping Paddy Maps",
    "Agricultural Land Use Dynamics",
    "GIS Inputs for Catchment Assessment",
  ],
  introduction: [
    "In the Stung Staung catchment, rice cultivation is the largest user of water. Understanding where and when paddy fields are cultivated is essential for estimating competing demands on the water sources that supply local utilities.",
    "Satellite time-series data make it possible to map cropping patterns across the whole catchment and track how they change from year to year.",
  ],
  goalsIntro: "The GIS and satellite component aimed to:",
  goals: [
    "Map seasonal single- and double-cropping paddy areas.",
    "Classify land cover across the catchment.",
    "Analyze six years of agricultural land use dynamics.",
    "Support catchment assessment and water resource planning.",
  ],
  methodology: [
    "Seasonal paddy area maps for single- and double-cropping systems were developed from satellite imagery, and land cover was classified using MODIS data and machine learning techniques.",
    "A time-series analysis covering 2016–2022 was carried out to characterize agricultural land use dynamics, providing GIS inputs to the catchment assessment and water resource planning.",
  ],
};

export default function StaungCatchment() {
  return <ProjectCardTemplate project={PROJECT} />;
}
