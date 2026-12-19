import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_0.png";
import OverviewImage from "../../assets/research/field/field_0.png";

const PROJECT = {
  title:
    "Climate Change Prediction / Data Business Development Research in the Field of Overseas Water Resources",
  period: "Apr 2023 ~ Apr 2024",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Research and development of climate prediction and climate data applications for overseas water resources projects.",
    "The work focused on using climate information to support water resources management, disaster risk reduction, and climate change adaptation, and on developing climate-related consulting and data-driven business opportunities.",
  ],
  summary: [
    { label: "Country", value: "Japan" },
    { label: "Period", value: "Apr 2023 – Apr 2024" },
    { label: "Client", value: "Nippon Koei Co., Ltd." },
    { label: "Project Type", value: "Research & Development" },
    { label: "Position", value: "Climate Change Analyst / Model Developer" },
    { label: "Theme", value: "Climate Change" },
  ],
  activities: [
    "Climate Model Development",
    "Evaluation of 54 CMIP5 GCMs",
    "Cloud Workflows on AWS",
    "Project-specific Climate Analysis",
  ],
  outputs: [
    "GCM Evaluation Toolkit",
    "Cloud-based Model Workflows",
    "Climate Analyses for Project Areas",
  ],
  introduction: [
    "Climate change is reshaping the design basis of water infrastructure worldwide. Consulting projects increasingly require robust climate projections, but processing many global climate models is data- and compute-intensive.",
    "A reusable, cloud-based analysis system allows climate information to be delivered quickly and consistently across overseas water resources projects.",
  ],
  goalsIntro: "The research aimed to:",
  goals: [
    "Develop models to evaluate Global Climate Models for project use.",
    "Maintain reliable, upgradable climate analysis workflows.",
    "Provide climate change analysis for specific project areas.",
    "Explore new climate modeling approaches.",
  ],
  methodology: [
    "Climate change analysis models were developed to evaluate 54 Global Climate Models (GCMs) from CMIP5 for use in climate change business studies. The models were managed, debugged, and upgraded to ensure smooth and reliable operation.",
    "Model workflows and data storage were operated on Amazon Web Services (AWS), enabling climate change analyses for project areas on request, alongside research into new climate modeling approaches.",
  ],
};

export default function ClimateDataResearch() {
  return <ProjectCardTemplate project={PROJECT} />;
}
