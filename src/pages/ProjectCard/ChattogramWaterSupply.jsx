import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_9.png";
import OverviewImage from "../../assets/research/field/field_9.png";

const PROJECT = {
  title: "JICA Preparatory Survey for Southern Chattogram Region Water Supply Project",
  period: "Apr 2023 ~ Jan 2024",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The survey aimed to assess and develop sustainable water supply solutions for the Southern Chattogram Region in Bangladesh.",
    "It evaluated water resources availability, water demand, infrastructure requirements, and climate resilience, supporting the preparation of future investments to improve access to safe and reliable water services.",
  ],
  summary: [
    { label: "Country", value: "Bangladesh" },
    { label: "Period", value: "Apr 2023 – Jan 2024" },
    { label: "Client", value: "JICA / Government of Bangladesh" },
    { label: "Project Type", value: "Preparatory Survey" },
    { label: "Position", value: "Hydrologist / Climate Change Analyst" },
    { label: "Theme", value: "Water Supply & Climate Risk" },
  ],
  activities: [
    "Climate Risk Assessment",
    "CMIP5 / CMIP6 Projections (RCP2.6, RCP8.5)",
    "Water Availability Analysis",
    "HEC-RAS Hydraulic Modeling",
  ],
  outputs: [
    "Climate Risk Assessment Report",
    "Hydraulic Assessment Report",
    "Supply Reliability Evaluation",
  ],
  introduction: [
    "The Southern Chattogram Region faces growing water demand, while its water sources are exposed to climate-related risks such as changing rainfall patterns and sea-level rise.",
    "A resilient water supply system must account for how future climate conditions could affect water availability and infrastructure performance.",
  ],
  goalsIntro: "The climate and hydraulic study aimed to:",
  goals: [
    "Assess climate change and water resource risks to the proposed project.",
    "Evaluate future water availability and supply reliability.",
    "Assess infrastructure resilience under future climate.",
    "Evaluate system performance under various demand scenarios.",
  ],
  methodology: [
    "Future climate impacts were evaluated using CMIP5 and CMIP6 projections under the RCP2.6 and RCP8.5 scenarios, and the resulting risks to water availability, supply reliability, and infrastructure resilience were assessed.",
    "Hydraulic modeling with HEC-RAS was performed to evaluate system performance under various water demand scenarios. Climate risk and hydraulic assessment reports were prepared to support project planning and detailed design.",
  ],
};

export default function ChattogramWaterSupply() {
  return <ProjectCardTemplate project={PROJECT} />;
}
