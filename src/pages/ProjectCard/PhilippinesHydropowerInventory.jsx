import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/project/philippines-hydropower/hero.jpg";
import OverviewMap from "../../assets/project/philippines-hydropower/overview-map.jpg";
import CountryMap from "../../assets/project/philippines-hydropower/card.jpg";
import Workflow from "../../assets/project/philippines-hydropower/workflow.jpg";
import Nationwide from "../../assets/project/philippines-hydropower/nationwide.jpg";
import Schemes from "../../assets/project/philippines-hydropower/schemes.jpg";
import TerrainRivers from "../../assets/project/philippines-hydropower/terrain-rivers.jpg";
import Inventory from "../../assets/project/philippines-hydropower/inventory.jpg";
import Planning from "../../assets/project/philippines-hydropower/planning.jpg";
import Basin3D from "../../assets/project/philippines-hydropower/basin-3d.jpg";
import Valley3D from "../../assets/project/philippines-hydropower/valley-3d.jpg";

const PROJECT = {
  title:
    "Hydropower Potential Assessment and Resource Inventory in the Philippines",
  period: "Aug 2025 ~ Present",
  heroImage: Hero,
  overviewImage: OverviewMap,
  overview: [
    "This project is building a national inventory of potential hydropower sites in the Philippines, focusing on sites with an installed capacity of 100 MW or more.",
    "Automated methods based on Python and GIS are used to search the whole country for run-of-river, reservoir and pumped-storage opportunities, combining information on terrain and water. The inventory is intended to help the Department of Energy (DOE) plan hydropower resources, prioritize projects and encourage private investment in renewable energy.",
  ],
  summary: [
    { label: "Country", value: "Philippines" },
    { label: "Period", value: "Aug 2025 – Present" },
    { label: "Client", value: "JICA / Department of Energy (DOE)" },
    { label: "Project Type", value: "Hydropower Resource Inventory" },
    { label: "Position", value: "GIS / Hydropower Inventory" },
    { label: "Tools", value: "Python, GIS, DEM, Hydrological Analysis" },
    { label: "Theme", value: "Hydropower & Renewable Energy" },
  ],
  activities: [
    "Automated Hydropower Site Identification",
    "Nationwide GIS-Based Resource Assessment",
    "Run-of-River & Reservoir Screening",
    "Pumped-Storage Screening",
    "GIS Database & Inventory Preparation",
  ],
  outputs: [
    "Nationwide Inventory of Potential Sites",
    "Candidate Site Datasets",
    "Screening & Assessment Results",
    "GIS Datasets for the Inventory Portal",
    "Technical Reports & Documentation",
  ],
  introduction: [
    "The Philippines aims to raise the share of renewable energy in its electricity generation to 50% by 2040. Hydropower can contribute by providing renewable electricity. Reservoir and pumped-storage plants can also store water and release it when power is needed, which helps to keep the power system flexible.",
    "Finding promising sites across a country of many islands requires a systematic look at terrain, rivers, water availability and possible project layouts. A nationwide inventory gives a common basis for identifying sites, deciding which ones to study further and supporting investment decisions.",
  ],
  goalsIntro: "The project aims to:",
  goals: [
    "Identify candidate hydropower sites with an indicative capacity of at least 100 MW.",
    "Assess run-of-river, reservoir and pumped-storage opportunities.",
    "Compile potential sites and their technical information into a national GIS database.",
    "Provide preliminary technical information to help select sites for further investigation.",
    "Strengthen the capacity of the Department of Energy in hydropower assessment, inventory management and planning.",
  ],
  methodology: [
    "Terrain and river networks: Digital elevation data are processed with GIS and Python to describe river gradients, elevation differences and drainage networks, and to find locations that could suit hydropower.",
    "Water availability: Hydrological information is added to evaluate how much water is available and to support preliminary estimates of power generation.",
    "Automated site identification: Python-based screening programs search for candidate locations for run-of-river, reservoir and pumped-storage schemes.",
    "Potential screening: Candidate locations are assessed against preliminary technical criteria to identify the more promising ones. This supports prioritization and later, more detailed feasibility studies.",
    "GIS inventory: Identified sites and their technical information are organized into a nationwide geospatial inventory that can be mapped, shared and updated.",
  ],
  methodologyImage: Workflow,
  methodologyCaption:
    "Workflow of the assessment (concept diagram). The maps, 3D views and diagrams on this page were made by CWIL from open data to explain the approach. They do not show project results or candidate sites. In the 3D views, heights are exaggerated and water is highlighted in blue. Open data: contains modified Copernicus Sentinel data 2019; Copernicus DEM, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA, all rights reserved; Natural Earth.",
  findings: [
    {
      heading: "Automated screening makes a nationwide assessment possible",
      text: "The project is ongoing, so these findings describe what the approach can do, not final inventory results. The Python and GIS workflow applies the same steps across the whole country, which allows candidate sites in different river basins and regions to be compared on the same basis. The maps show how elevation data can be turned into rivers and river basins at national scale.",
      image: Nationwide,
    },
    {
      heading: "Each type of hydropower needs its own screening approach",
      text: "Run-of-river, reservoir and pumped-storage schemes have different technical requirements, so they cannot all be searched for in the same way. Covering all three widens the assessment beyond conventional river hydropower.",
      image: Schemes,
    },
    {
      heading: "Terrain and water guide where to look",
      text: "Elevation differences, river systems and water availability are the starting point for finding possible sites. The Cagayan River Basin in northern Luzon is used here as an example. The main river is almost flat for its first 200 km or so, and it and its tributaries become much steeper toward the mountains. Steep sections can provide a large drop over a short distance.",
      image: TerrainRivers,
    },
    {
      heading: "A GIS inventory makes site information easier to manage",
      text: "Keeping candidate sites in one geospatial inventory gives a consistent way to store, view and update their information. This supports the Department of Energy in managing hydropower data and in identifying sites that need further technical investigation.",
      image: Inventory,
    },
    {
      heading: "Preliminary screening supports hydropower planning",
      text: "By finding and documenting candidate locations in a systematic way, the assessment gives a technical basis for prioritizing projects and guiding later feasibility studies. It can support better-informed planning and investment promotion, but it does not replace detailed study of each site.",
      image: Planning,
    },
  ],
  gallery: [CountryMap, Basin3D, Valley3D],
};

export default function PhilippinesHydropowerInventory() {
  return <ProjectCardTemplate project={PROJECT} />;
}
