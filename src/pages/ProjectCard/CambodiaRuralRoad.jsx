import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_0.jpg";
import OverviewImage from "../../assets/project/rrcip/overview-bridge.jpg";
import Workflow from "../../assets/project/rrcip/workflow.jpg";
import FloodMechanism from "../../assets/project/rrcip/flood-mechanism.jpg";
import CatchmentMap from "../../assets/project/rrcip/catchment-map.jpg";
import ModelSatellite from "../../assets/project/rrcip/model-satellite.jpg";
import FloodFuture from "../../assets/project/rrcip/flood-future.jpg";
import CrossingPolicy from "../../assets/project/rrcip/crossing-policy.jpg";
import BridgeDesign from "../../assets/project/rrcip/bridge-design.png";
import Bridge1 from "../../assets/project/rrcip/bridge-1.jpg";
import Bridge2 from "../../assets/project/rrcip/bridge-2.jpg";
import Bridge3 from "../../assets/project/rrcip/bridge-3.jpg";

const PROJECT = {
  title: "Rural Road Connectivity Improvement Project (RRCIP) in Cambodia",
  period: "Jun 2024 ~ Apr 2025",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Many rural roads around the Tonle Sap Lake flood during the rainy season, which cuts villages off from markets, schools and health services. The project improves these roads, together with their bridges and culverts, so that they can be used all year and withstand a changing climate.",
    "This study provides the water analysis behind the road design. It estimates how much water reaches each crossing, how deep and how long the land floods, and how climate change could affect both by 2050.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Location", value: "Provinces around the Tonle Sap Lake" },
    { label: "Period", value: "Jun 2024 – Apr 2025" },
    { label: "Implementing Agency", value: "Ministry of Rural Development" },
    { label: "Funding", value: "JICA (Japanese ODA Loan)" },
    { label: "Project Type", value: "Detailed Design" },
    { label: "Position", value: "Hydrologist / Climate Change Analyst" },
    { label: "Theme", value: "Flood & Drainage" },
  ],
  activities: [
    "Rainfall & River Discharge Analysis",
    "Automatic Catchment Mapping with Python",
    "RRI Flood Modeling",
    "Climate Change Analysis (SSP5-8.5, 2050)",
    "Culvert Hydraulic Design",
    "Bridge Water Level Analysis with HEC-RAS",
  ],
  outputs: [
    "Flood Analysis of 38 Rural Roads",
    "Drainage Analysis of 1,200+ Culverts",
    "Flood Depth and Duration Maps",
    "Catchment Maps for Culverts and Bridges",
    "Climate-Resilient Culvert and Bridge Recommendations",
  ],
  introduction: [
    "The land around the Tonle Sap Lake is very flat, and roads there flood from two directions. Heavy rain sends water down from the surrounding hills, while the lake rises in the rainy season and pushes water back onto the floodplain. Low road levels and undersized culverts make the flooding worse.",
    "Raising a road can keep it dry, but it can also act like a dam and cause deeper flooding for the people living upstream. The size of every culvert and bridge therefore has to be chosen together with the road level.",
  ],
  goalsIntro: "The hydrological and climate change study aimed to:",
  goals: [
    "Estimate flood discharge at each culvert and bridge.",
    "Map flood depth and duration, including the effect of the Tonle Sap Lake.",
    "Assess how climate change could affect rainfall and floods by 2050.",
    "Recommend culvert and bridge sizes that keep roads open without raising flood levels upstream.",
  ],
  methodology: [
    "Data: Daily rainfall, river water level and discharge records were collected from Cambodia's Ministry of Water Resources and Meteorology. They were combined with elevation, land cover and soil maps, and with flood marks surveyed in the field.",
    "Flood discharge: Small catchments were calculated with the Rational Formula and medium ones with the Generalized Tropical Flood Model (GTFM). For large basins and areas affected by the lake, the Rainfall-Runoff-Inundation (RRI) model simulated river flow and flooding together.",
    "Climate change: Future rainfall was based on 31 global climate models (CMIP6) from the World Bank Climate Change Knowledge Portal, using a high-emission scenario (SSP5-8.5) for around 2050.",
    "Hydraulic design: Culverts were sized following the road design standard of Cambodia's Ministry of Public Works and Transport. Water levels at bridges were calculated with HEC-RAS.",
  ],
  methodologyImage: Workflow,
  methodologyCaption:
    "Workflow of the hydrological and hydraulic analysis. Figures and photos on this page are from, or adapted from, the project's Hydrological Report (Consultant JV, 2025). Bridge photos and the bridge and catchment examples are from Pursat Province. Satellite flood image: NASA MODIS. Catchment map background: Google Satellite.",
  findings: [
    {
      heading: "Roads flood from both rain and the lake",
      text: "Water from rainstorms flows toward the lake, while backwater from the Tonle Sap Lake spreads in the opposite direction. The project roads lie between the two, so both had to be included in the analysis. On the map, TSL stands for Tonle Sap Lake.",
      image: FloodMechanism,
    },
    {
      heading: "Catchments mapped automatically",
      text: "With so many crossings to analyze, a Python program was developed to draw the catchment of each one and calculate its area, slope, land cover and soil type. This example shows two roads in Pursat Province, where each diamond is a culvert or bridge.",
      image: CatchmentMap,
    },
    {
      heading: "The model captures the 2010 flood",
      text: "The RRI model was checked against the large flood of October 2010. The simulated flood area is similar to the one seen by satellite. The model also followed measured river flow well on the Pursat and Sreng rivers (R² of 0.70 and 0.86), while the match was weaker on the other rivers that were checked.",
      image: ModelSatellite,
    },
    {
      heading: "A 100-year flood in 2050 would reach further",
      text: "By around 2050, the heaviest one-day rainfall expected once in 100 years could increase by about 10–15% in the project area under the high-emission scenario. The maps compare the simulated 2010 flood with a 100-year flood under this future climate, which covers much more land, especially in the northwest.",
      image: FloodFuture,
    },
    {
      heading: "Wider crossings protect communities upstream",
      text: "The design rule was to keep the flood level upstream from rising. Raising a road without enough openings expands the flooded area. Wider culverts and bridges let the water pass, so the road can be raised without moving the problem to the people living upstream.",
      image: CrossingPolicy,
    },
    {
      heading: "Example: a bridge in Pursat Province",
      text: "At one existing bridge, the 100-year flood would cover the deck. With a longer and higher bridge, the same flood passes below the deck, and the calculated water level is about 1 m lower.",
      image: BridgeDesign,
    },
  ],
  gallery: [Bridge1, Bridge2, Bridge3],
};

export default function CambodiaRuralRoad() {
  return <ProjectCardTemplate project={PROJECT} />;
}
