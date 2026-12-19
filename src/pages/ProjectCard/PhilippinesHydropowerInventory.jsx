import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_4.png";
import OverviewImage from "../../assets/research/field/field_1.png";

const PROJECT = {
  title:
    "The Project on Resource Inventory of Hydropower Potential Sites in the Philippines",
  period: "Aug 2025 ~ Present",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "This project targets hydropower development sites of 100 MW or more throughout the Philippines, building a nationwide inventory and providing training on financial evaluation, hydropower technology, and inventory operation and maintenance.",
    "It supports the Department of Energy in reviewing policies and support measures, and in organizing an implementation framework that promotes private-sector hydropower development toward the national goal of a 50% renewable energy share by 2040.",
  ],
  summary: [
    { label: "Country", value: "Philippines" },
    { label: "Period", value: "Aug 2025 – Present" },
    { label: "Client", value: "JICA / Department of Energy (DOE)" },
    { label: "Project Type", value: "Pre-F/S, F/S, D/D" },
    { label: "Position", value: "GIS / Hydropower Inventory" },
    { label: "Theme", value: "Hydropower" },
  ],
  activities: [
    "Automated Site Identification (Python)",
    "Nationwide GIS Inventory",
    "Run-of-River, Reservoir & Pumped-Storage Screening",
    "GIS Web Portal Data Preparation",
  ],
  outputs: [
    "National Hydropower Site Inventory",
    "GIS Datasets for Web Portal",
    "Inventory & Analysis Reports",
  ],
  introduction: [
    "The Philippines aims to reach a 50% share of renewable energy in total electricity generation by 2040. Large-scale hydropower is a key resource for reaching this target, but potential sites need to be systematically identified and documented to attract investment.",
    "A consistent, nationwide inventory of sites above 100 MW provides the foundation for planning, policy making, and engagement with private power developers.",
  ],
  goalsIntro: "The project aims to:",
  goals: [
    "Build a nationwide inventory of hydropower sites of 100 MW or more.",
    "Cover run-of-river, reservoir, and pumped-storage development types.",
    "Strengthen DOE staff capacity in evaluation and inventory management.",
    "Promote private-sector hydropower development.",
  ],
  methodology: [
    "Automated Python programs were developed to identify potential hydropower sites across the country, covering run-of-river, reservoir, and pumped-storage schemes. The tools process terrain and hydrological data at national scale to locate and characterize candidate sites.",
    "Results were compiled into a nationwide GIS-based inventory, and GIS data inputs were prepared for a web portal showcasing potential hydropower plants above 100 MW. Detailed reports document the data inventory and the analysis of hydropower potential.",
  ],
};

export default function PhilippinesHydropowerInventory() {
  return <ProjectCardTemplate project={PROJECT} />;
}
