import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_2.png";
import OverviewImage from "../../assets/research/field/field_6.png";

const PROJECT = {
  title:
    "Detailed Engineering Design of the Permanent/Long-Term Solution of Pasig-Potrero Bridge",
  period: "Jan 2024 ~ May 2024",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The project aimed to develop a permanent and climate-resilient solution for the Pasig-Potrero Bridge by addressing river morphology changes, flood hazards, and hydraulic challenges affecting bridge stability and connectivity.",
    "The study supported the detailed engineering design of long-term structural and river management measures to improve infrastructure resilience, public safety, and transportation access.",
  ],
  summary: [
    { label: "Country", value: "Philippines" },
    { label: "Period", value: "Jan 2024 – May 2024" },
    { label: "Client", value: "Bases Conversion and Development Authority" },
    { label: "Project Type", value: "Detailed Design" },
    { label: "Position", value: "River Engineer / Climate Change Engineer" },
    { label: "Theme", value: "River Engineering" },
  ],
  activities: [
    "Climate Change Analysis (CMIP5)",
    "100-year Design Flood Hydrology",
    "Hydraulic Modeling & Pier Scour",
    "Satellite-based Morphology & Land Cover Analysis",
  ],
  outputs: [
    "Climate-adjusted Design Discharge",
    "Design Flood Levels & Velocities",
    "Local Scour Assessment",
    "Sediment Erosion Study",
  ],
  introduction: [
    "The Pasig-Potrero River drains the slopes of Mt. Pinatubo, which erupted in 1991 and deposited vast amounts of volcanic sediment. The river continues to experience rapid morphological change and riverbed degradation, threatening the stability of the Pasig-Potrero Bridge.",
    "A long-term solution requires integrating river engineering and bridge design, informed by both hydraulic analysis and the long-term evolution of the river.",
  ],
  goalsIntro: "The river and climate study aimed to:",
  goals: [
    "Determine the 100-year design flood considering climate change.",
    "Calculate flood water levels and velocities at the bridge.",
    "Assess local scour at bridge piers.",
    "Understand long-term river morphology and sediment erosion since 1991.",
  ],
  methodology: [
    "Near-future climate change under low and high emission scenarios of CMIP5 was analyzed for the Luzon region and used to estimate the 100-year design flood at the bridge. Hydraulic analysis for various flood probabilities provided water levels and velocities for the bridge and river structures, and local scour at the piers was assessed.",
    "River morphology around the bridge was studied with Landsat and Sentinel-2 imagery to determine the minimum width of river protection structures. Land cover in the Pasac Delta, the upstream basin, and the Mega Dike area was classified with unsupervised machine learning to analyze land cover change and sediment erosion from before the 1991 eruption to the present.",
  ],
};

export default function PasigPotreroBridge() {
  return <ProjectCardTemplate project={PROJECT} />;
}
