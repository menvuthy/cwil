import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_2.png";
import OverviewImage from "../../assets/research/field/field_2.png";

const PROJECT = {
  title:
    "Data Collection Survey for Upgrade of Dams in Vu Gia River and Thu Bon River in Vietnam, Phase 2",
  period: "Apr 2023 ~ Jul 2023",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The survey assessed the condition, operational performance, and development needs of dams in the Vu Gia and Thu Bon River Basin to support future dam upgrading and water resources management.",
    "It evaluated flood management, water security, dam safety, and climate resilience to enhance sustainable river basin development and reduce disaster risks.",
  ],
  summary: [
    { label: "Country", value: "Vietnam" },
    { label: "Period", value: "Apr 2023 – Jul 2023" },
    { label: "Client", value: "Japan Water Agency (JWA)" },
    { label: "Project Type", value: "Data Collection Survey" },
    { label: "Position", value: "Hydrologist / Supporting Engineer" },
    { label: "Theme", value: "Dams & Water Resources" },
  ],
  activities: [
    "Hydrological & Dam Operation Data Collection",
    "River Flow Analysis",
    "Site Inspection Support",
  ],
  outputs: [
    "Organized Hydrological Database",
    "River Flow Analysis Results",
  ],
  introduction: [
    "The Vu Gia and Thu Bon River Basin in central Vietnam is subject to severe floods, and its many dams play an important role in both flood management and water supply.",
    "Upgrading dam operations requires a sound understanding of historical river flows and how existing dams are being operated.",
  ],
  goalsIntro: "The hydrological component aimed to:",
  goals: [
    "Collect hydrological and dam operation data from government stakeholders.",
    "Analyze river flow conditions in the basin.",
    "Support field inspections of dam facilities.",
  ],
  methodology: [
    "Hydrological and dam operation data were collected from governmental stakeholders in Vietnam, then organized and used for river flow analysis.",
    "Logistics and site inspections were supported to complement the data analysis with field observations.",
  ],
};

export default function VuGiaThuBonDams() {
  return <ProjectCardTemplate project={PROJECT} />;
}
