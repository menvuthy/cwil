import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/project/sihanoukville/hero.jpg";
import StudyArea from "../../assets/project/sihanoukville/study-area.jpg";
import LandCover from "../../assets/project/sihanoukville/land-cover.jpg";
import DesignRainfall from "../../assets/project/sihanoukville/design-rainfall.jpg";
import Calibration from "../../assets/project/sihanoukville/calibration.jpg";
import UrbanDevelopment from "../../assets/project/sihanoukville/urban-development.jpg";
import ClimateChange from "../../assets/project/sihanoukville/climate-change.jpg";
import FloodDepth from "../../assets/project/sihanoukville/flood-depth.jpg";
import FlowVelocity from "../../assets/project/sihanoukville/flow-velocity.jpg";
import FloodHazard from "../../assets/project/sihanoukville/flood-hazard.jpg";
import ChannelImprovement from "../../assets/project/sihanoukville/channel-improvement.jpg";

const PROJECT = {
  title:
    "Impacts of Urbanization and Climate Change on Flood Hazard and Countermeasures in Preah Sihanouk City, Cambodia",
  period: "May 2026 ~ Aug 2026",
  heroImage: Hero,
  overviewImage: StudyArea,
  overview: [
    "Preah Sihanouk City (Sihanoukville) is one of Cambodia's fastest-changing coastal cities, and recent floods have cut roads and entered homes. This CWIL study examines how urban growth and a changing climate affect flooding across the city.",
    "Using a two-dimensional HEC-RAS model, we compared past and present land cover, present and future rainfall, and an enlarged main drainage channel to show where flooding deepens and where drainage improvements can help.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Location", value: "Preah Sihanouk City" },
    { label: "Period", value: "May 2026 – Aug 2026" },
    { label: "Project Type", value: "Research" },
    { label: "Theme", value: "Urban Flood Hazard" },
  ],
  activities: [
    "2D Flood Modeling (HEC-RAS)",
    "Land Cover Change Analysis",
    "Design Rainfall under Climate Change (CMIP6)",
    "Flood Hazard Classification",
    "Channel Improvement Assessment",
  ],
  outputs: [
    "Flood Depth and Velocity Maps",
    "Flood Hazard Maps (H1–H5)",
    "Present and Future IDF Curves",
    "Research Manuscript, Poster and Slides",
  ],
  introduction: [
    "Sihanoukville has grown rapidly over the past decade. Roads, buildings and other paved surfaces have replaced vegetation, while heavy monsoon rainfall and limited drainage capacity leave low-lying areas exposed. Flooding in June 2025 and June 2026 disrupted transport and affected local communities.",
    "Urban growth and climate change can both alter flooding, but their effects vary from place to place. Local evidence is needed to plan drainage and future development in the city.",
  ],
  goalsIntro:
    "This study aimed to investigate the impacts of urban development and climate change on flood hazards and evaluate the effectiveness of flood countermeasures in Sihanoukville, Cambodia by:",
  goals: [
    "Quantify how urban development and climate change affect flood extent and depth.",
    "Compare flood hazard under present and future extreme rainfall in today's city.",
    "Test whether widening and deepening the main drainage channel reduces flooding.",
  ],
  methodology: [
    "A 2D HEC-RAS model was built for four urban drainage basins using FABDEM terrain with manual channel corrections, land cover maps for 2010 and 2025, and GPM-IMERG satellite rainfall. Future rainfall for the 2050s was derived from CMIP6 projections under the SSP2-4.5 and SSP5-8.5 scenarios.",
    "The model was calibrated with the 26–27 July 2026 flood. Simulated depths differed from those estimated at seven flood marks by 0.09 m on average. Because these marks are few and approximate, the results are best used to compare scenarios rather than to predict exact depths at a given location.",
  ],
  methodologyImage: LandCover,
  methodologyCaption:
    "Land cover in 2010 (SERVIR Southeast Asia) and 2025 (Dynamic World). Built-up areas are shown in red.",
  findings: [
    {
      heading: "Urban Development: Smaller Extent, Deeper Flooding",
      text: "Under the same July 2026 rainfall, changing land cover from 2010 to 2025 reduced the flooded area (depth of 0.10 m or more) by 6.8%, from 7.16 to 6.67 km². However, the area flooded to 0.50 m or more grew by 26%, from 1.02 to 1.29 km², mainly in Buon commune.",
      image: UrbanDevelopment,
    },
    {
      heading: "Climate Change: Wider and Deeper Flooding",
      text: "With land cover held at 2010 conditions, projected rainfall under SSP5-8.5 in the 2050s increased the flooded area by 9.7%, from 7.16 to 7.85 km², and the area flooded to 0.50 m or more by 19%.",
      image: ClimateChange,
    },
    {
      heading: "Future Extreme Rainfall in Today's City",
      text: "For a 50-year storm over 2025 land cover, the area of high to extreme hazard (H4–H5) increased from 7.63 km² under the present climate to 8.60 km² under SSP2-4.5 and 8.93 km² under SSP5-8.5 in the 2050s, rises of 12.6% and 17.0% respectively.",
      image: FloodHazard,
    },
    {
      heading: "Channel Improvement: Local Benefits",
      text: "Widening the main channel to 60 m and deepening it to 3 m reduced flooding along parts of the improved reach under all three climate scenarios. Flooding persisted elsewhere, so channel works alone would not resolve flooding across the city.",
      image: ChannelImprovement,
    },
  ],
  gallery: [Calibration, DesignRainfall, FloodDepth, FlowVelocity],
};

export default function SihanoukvilleFloodHazard() {
  return <ProjectCardTemplate project={PROJECT} />;
}
