import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/home-bg/purpose/flood_map.png";
import OverviewImage from "../../assets/research/field/field_7.png";

const PROJECT = {
  title:
    "Flood Damage Assessment on Rice Crops in Pursat Province, Cambodia (Graduate Research)",
  period: "Oct 2018 ~ Sep 2020",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Assessment of flood impacts on rice production in Pursat Province, Cambodia, integrating satellite remote sensing, GIS, and field data analysis.",
    "The research quantified agricultural damage caused by flooding and evaluated its implications for food security, rural livelihoods, and disaster risk management.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Period", value: "Oct 2018 – Sep 2020" },
    { label: "Institution", value: "The University of Tokyo" },
    { label: "Project Type", value: "Research (M.Eng.)" },
    { label: "Position", value: "River Engineer (Graduate Student)" },
    { label: "Theme", value: "Flood Damage Assessment" },
  ],
  activities: [
    "Paddy Mapping with Remote Sensing",
    "RRI Flood Inundation Modeling",
    "Damage Function Development",
    "Climate Change Impact Assessment",
  ],
  outputs: [
    "Paddy Cultivation Maps",
    "Depth–Duration–Damage Functions",
    "Rice Damage under Design Floods",
    "JpGU-AGU 2020 Presentation",
  ],
  introduction: [
    "Rice is the backbone of Cambodia's rural economy, and the floodplains around the Tonle Sap Lake are regularly inundated. In Pursat Province, floods can severely damage crops depending on their growth stage.",
    "Quantifying how flood depth and duration translate into crop losses is essential for flood risk management and for protecting rural livelihoods.",
  ],
  goalsIntro: "This research aimed to:",
  goals: [
    "Map paddy cultivation areas to quantify agricultural exposure.",
    "Simulate flood inundation in the Pursat River Basin.",
    "Develop damage functions for early-, medium-, and late-maturity rice.",
    "Assess rice damage under design floods and future climate.",
  ],
  methodology: [
    "Paddy cultivation maps were developed using satellite remote sensing and GIS. Hydrological and flood inundation modeling of the Pursat River Basin was performed with the Rainfall-Runoff-Inundation (RRI) model.",
    "Flood depth–duration–damage functions were developed for early-, medium-, and late-maturity rice crops, and used to assess flood-induced damage under various design flood scenarios and future climate change. The work was presented at the JpGU-AGU Joint Meeting 2020.",
  ],
};

export default function PursatFloodRice() {
  return <ProjectCardTemplate project={PROJECT} />;
}
