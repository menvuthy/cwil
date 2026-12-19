import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_5.png";
import OverviewImage from "../../assets/research/field/field_5.png";

const PROJECT = {
  title: "Oi River Comprehensive Sediment Management Plan Examination Work",
  period: "Jan 2022 ~ Aug 2022",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Development of a comprehensive sediment management plan for the Oi River Basin to address sediment-related challenges affecting river systems, reservoirs, flood management infrastructure, and ecosystems.",
    "The project assessed sediment transport processes, river morphology changes, and long-term sediment dynamics to support sustainable river basin management and disaster risk reduction.",
  ],
  summary: [
    { label: "Country", value: "Japan" },
    { label: "Period", value: "Jan 2022 – Aug 2022" },
    { label: "Client", value: "Government of Japan" },
    { label: "Project Type", value: "Basic Study" },
    { label: "Position", value: "Hydrologist" },
    { label: "Theme", value: "Sediment Management" },
  ],
  activities: [
    "Cross-section Analysis",
    "iRIC Hydraulic Modeling",
    "Geomorphological Analysis",
  ],
  outputs: [
    "Channel Condition Assessment",
    "Flood Water Level Estimates",
    "Inputs to Sediment Management Plan",
  ],
  introduction: [
    "The Oi River in Shizuoka Prefecture carries large volumes of sediment from steep mountain catchments. Dams, riverbed changes, and coastal erosion are all connected through the sediment budget of the basin.",
    "Managing sediment comprehensively, from the mountains to the coast, is key to balancing flood safety, water use, and the river environment.",
  ],
  goalsIntro: "The hydraulic study aimed to:",
  goals: [
    "Assess channel conditions and river morphology.",
    "Estimate flood water levels and flow characteristics.",
    "Support sediment management and flood risk assessment.",
  ],
  methodology: [
    "River cross-sectional data were analyzed to assess channel conditions and morphological change along the river.",
    "Hydraulic modeling with iRIC was performed to estimate flood water levels and river flow characteristics, supporting sediment management and flood risk assessment through combined hydraulic and geomorphological analyses.",
  ],
};

export default function OiRiverSediment() {
  return <ProjectCardTemplate project={PROJECT} />;
}
