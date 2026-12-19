import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/home-bg/purpose/satelltie_rain.jpg";
import OverviewImage from "../../assets/research/field/field_3.png";

const PROJECT = {
  title:
    "The Project for Flood Control Master Plan Toward Disaster Risk Reduction Investment",
  period: "May 2025 ~ Jul 2025",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Indonesia faces a high flood risk due to its climate and geography. Alongside structural measures such as river rehabilitation, non-structural measures such as flood forecasting are being implemented across river basins.",
    "This project aims to improve the institutional capacity of the Ministry of Public Works and National Housing (PUPR) to formulate and implement flood control master plans, advancing disaster risk reduction investment in the flood control sector.",
  ],
  summary: [
    { label: "Country", value: "Indonesia" },
    { label: "Period", value: "May 2025 – Jul 2025" },
    { label: "Client", value: "PUPR / JICA" },
    { label: "Project Type", value: "Master Plan" },
    { label: "Position", value: "Hydrologist / Climate Change Analyst" },
    { label: "Theme", value: "Flood Modeling" },
  ],
  activities: [
    "Satellite Rainfall Analysis (ERA5, GPM, GSMaP)",
    "Rainfall Bias Correction",
    "HEC-HMS Hydrological Modeling",
    "Climate Change Impact Assessment",
  ],
  outputs: [
    "Bias-corrected Rainfall Inputs",
    "Citarum Basin Flood Hydrology",
    "Hydrology & Climate Change Report",
  ],
  introduction: [
    "Master plans for flood control serve as the basis for flood control investment. There is an urgent need to formulate new master plans and improve existing ones so that disaster risk reduction investment can be made in advance of disasters.",
    "The Citarum River Basin in West Java was analyzed to support this process, with a focus on high-frequency floods and the impacts of climate change.",
  ],
  goalsIntro: "The hydrological component aimed to:",
  goals: [
    "Prepare reliable rainfall inputs from satellite-based datasets.",
    "Simulate flood hydrology of the Citarum River Basin.",
    "Assess climate change impacts under high-emission scenarios.",
    "Support evidence-based flood control master planning.",
  ],
  methodology: [
    "Satellite-based rainfall datasets from ERA5, GPM, and GSMaP were analyzed and bias-corrected to prepare inputs for hydrological model simulations.",
    "A HEC-HMS model of the Citarum River Basin was used to analyze high flood frequency and the impact of climate change under high greenhouse gas emission scenarios. Findings were documented in technical reports on hydrological and climate change analysis.",
  ],
};

export default function IndonesiaFloodMasterPlan() {
  return <ProjectCardTemplate project={PROJECT} />;
}
