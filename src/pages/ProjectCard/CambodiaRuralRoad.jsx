import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_0.png";
import OverviewImage from "../../assets/research/field/field_5.png";

const PROJECT = {
  title: "Rural Road Connectivity Improvement Project (RRCIP) in Cambodia",
  period: "Jun 2024 ~ Apr 2025",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The project aims to improve rural road connectivity and climate resilience through the rehabilitation and upgrading of rural transport infrastructure.",
    "It enhances year-round access to markets, social services, and economic opportunities while reducing vulnerability to flooding and other climate-related hazards.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Period", value: "Jun 2024 – Apr 2025" },
    { label: "Client", value: "Ministry of Rural Development / JICA" },
    { label: "Project Type", value: "Detailed Design" },
    { label: "Position", value: "Hydrologist / Climate Change Analyst" },
    { label: "Theme", value: "Flood & Drainage" },
  ],
  activities: [
    "Hydrological & Hydraulic Analysis",
    "Climate Change Analysis (RCP8.5, SSP5-8.5)",
    "RRI Flood Modeling",
    "Culvert Hydraulic Design",
  ],
  outputs: [
    "Analysis of 38 Rural Roads",
    "Drainage Analysis of 1,200+ Culverts",
    "Climate-resilient Culvert Recommendations",
    "Hydrology & Flood Risk Reports",
  ],
  introduction: [
    "Rural roads in the Tonle Sap region are frequently disrupted by seasonal flooding, cutting communities off from markets and services. Climate change is expected to intensify these flood conditions.",
    "Adequately sized drainage structures are essential for keeping roads open year-round and protecting the investment in rural infrastructure.",
  ],
  goalsIntro: "The hydrological and climate change study aimed to:",
  goals: [
    "Assess flood conditions along 38 rural road projects in the Tonle Sap region.",
    "Evaluate future flood risks under climate change scenarios.",
    "Analyze the drainage capacity of more than 1,200 culverts.",
    "Recommend climate-resilient culvert designs.",
  ],
  methodology: [
    "Hydrological, hydraulic, and climate change analyses were carried out for 38 rural road projects. Future flood risks were assessed under the RCP8.5 and SSP5-8.5 climate scenarios to understand their impacts on rural transport infrastructure.",
    "Drainage and flood analyses for more than 1,200 culverts were performed using Rainfall-Runoff-Inundation (RRI) modeling and hydraulic design methods, leading to climate-resilient culvert design recommendations and technical reports for the detailed design.",
  ],
};

export default function CambodiaRuralRoad() {
  return <ProjectCardTemplate project={PROJECT} />;
}
