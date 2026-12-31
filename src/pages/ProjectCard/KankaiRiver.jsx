import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/home-bg-2.jpg";
import OverviewImage from "../../assets/project/kankai/headworks.jpg";
import Workflow from "../../assets/project/kankai/workflow.jpg";
import Flood2025 from "../../assets/project/kankai/flood-2025.png";
import AnnualMax from "../../assets/project/kankai/annual-max.jpg";
import LandCover from "../../assets/project/kankai/land-cover.jpg";
import SoilErosion from "../../assets/project/kankai/soil-erosion.jpg";
import SoilLoss from "../../assets/project/kankai/soil-loss.png";
import RiverZones from "../../assets/project/kankai/river-zones.jpg";
import LandsatWorkflow from "../../assets/project/kankai/landsat-workflow.jpg";
import BasinMap from "../../assets/project/kankai/basin-map.jpg";
import Driftwood from "../../assets/project/kankai/driftwood.jpg";
import FloodMark from "../../assets/project/kankai/flood-mark.jpg";

const PROJECT = {
  title:
    "Data Collection Survey for Promotion of Irrigated Agriculture in Kankai Irrigation Scheme, Nepal",
  period: "Feb 2026 ~ Feb 2027",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The Kankai River in eastern Nepal supplies water to about 8,900 ha of farmland and 17,000 farm households. The water is diverted at the Kankai Headworks, a weir completed in 1977. Since 1983, the riverbed just downstream has dropped by about 5 m, and large monsoon floods bring sediment and driftwood that block the intake.",
    "This study looks at the whole river basin to understand the floods and sediment that reach the headworks. It covers four parts: hydrological and hydraulic analysis, land cover change, soil erosion, and river morphology.",
  ],
  summary: [
    { label: "Country", value: "Nepal" },
    { label: "Location", value: "Ilam and Jhapa Districts, Koshi Province" },
    { label: "Period", value: "Feb 2026 – Feb 2027" },
    { label: "Project Type", value: "JICA Data Collection Survey" },
    { label: "Basin Area", value: "1,165 km² at the headworks" },
    { label: "Position", value: "Hydrologist / Satellite Image Analyst" },
    { label: "Theme", value: "Hydrology, Soil Erosion, Land Cover & River Morphology" },
  ],
  activities: [
    "HEC-HMS Rainfall-Runoff Modeling",
    "Flood Frequency & Climate Change Analysis",
    "Land Cover Mapping with Sentinel-2",
    "Soil Erosion Mapping with USLE",
    "River Morphology Analysis with Landsat",
  ],
  outputs: [
    "Hourly River Discharge (2000–2025)",
    "Design Floods under Present and Future Climate",
    "Annual Land Cover Maps (2016–2025)",
    "Soil Erosion Map of the Basin",
    "River Zones from Mountains to Plains",
  ],
  introduction: [
    "The Kankai River starts in the hills of the Mahabharat Range, crosses the Siwalik Hills, and flows across the Terai Plain to India. More than 70% of the yearly rain falls between June and September, so the river changes quickly between low flow and large floods.",
    "On 4–5 October 2025, heavy rain caused one of the largest floods in recent years. It damaged riverbank protection and a suspension bridge, and it took about one week of manual work to clear sediment and driftwood from the irrigation intake. Planning for the future of the headworks requires a clear picture of how much water and sediment the river can bring.",
  ],
  goalsIntro: "The river basin analysis aimed to:",
  goals: [
    "Reproduce the October 2025 flood and estimate its peak discharge.",
    "Determine design floods for the present climate and the 2050s.",
    "Track land cover change across the basin from 2016 to 2025.",
    "Map where soil erosion is highest and which areas produce the most sediment.",
    "Describe how the river's form changes from the mountains to the plains.",
  ],
  methodology: [
    "Hydrology: A HEC-HMS model was built using rainfall observed by Nepal's Department of Hydrology and Meteorology and bias-corrected GPM-IMERG satellite rainfall. Because past discharge records could not be fully verified, the model was calibrated mainly with water levels and flood marks from October 2025. It then simulated hourly discharge for 2000–2025 under the present climate and two scenarios for the 2050s (SSP2-4.5 and SSP5-8.5).",
    "Land cover: Yearly maps were made from 10 m Sentinel-2 images using Dynamic World, a land cover dataset based on deep learning.",
    "Soil erosion: The Universal Soil Loss Equation (USLE) estimated average yearly soil loss from five factors: rainfall, soil type, slope, land cover and conservation practice.",
    "River morphology: Landsat images from 1988 to 2026 were processed with Google Earth Engine and Python to extract river channels and water areas using the Normalized Difference Water Index (NDWI).",
  ],
  methodologyImage: Workflow,
  methodologyCaption:
    "Workflow of the rainfall-runoff analysis. Figures and photos on this page are from the project's Draft Final Report (JICA Survey Team). Photos of the October 2025 flood: Kankai Irrigation Management Office. Base map of the soil erosion map: Esri, Earthstar Geographics.",
  findings: [
    {
      heading: "The October 2025 flood peaked at about 4,160 m³/s",
      text: "The model estimates a peak of about 4,160 m³/s near the headworks, well above the 3,000 m³/s used in the original design. Discharge stayed above 400 m³/s for about 30 hours. A separate hydraulic calculation based on the flood mark gave a similar peak of about 4,000 m³/s.",
      image: Flood2025,
    },
    {
      heading: "Climate change could raise the 100-year flood by up to 16%",
      text: "The 100-year flood is estimated at about 4,850 m³/s today. By the 2050s, it could rise to about 5,130 m³/s under a medium-emission scenario (SSP2-4.5) or 5,620 m³/s under a high-emission scenario (SSP5-8.5). The chart shows the largest simulated flood of each year from 2000 to 2025, with present rainfall and with rainfall adjusted for each scenario.",
      image: AnnualMax,
    },
    {
      heading: "Forest cover has stayed stable",
      text: "Trees cover more than 80% of the mapped area, mostly in the upstream mountains, where they help to limit erosion and slow down runoff. Cropland is found mainly in the lower basin. Some classes vary from year to year, but there was no significant change in the overall land cover between 2016 and 2025.",
      image: LandCover,
    },
    {
      heading: "Most erosion comes from the upstream mountains",
      text: "Steep slopes and heavy rain make the mountains the main source of sediment. The middle of the basin mostly carries this sediment downstream, and the flat southern part has very low erosion and is where sediment settles.",
      image: SoilErosion,
    },
    {
      heading: "28% of the area produces 60% of the soil loss",
      text: "Areas with high and very high erosion (more than 50 tonnes per hectare per year) cover about 28% of the mapped area but produce about 60% of the estimated soil loss, or 3.1 million tonnes per year. These areas are the most important for understanding the sediment supply to the river.",
      image: SoilLoss,
    },
    {
      heading: "The river changes form as it leaves the mountains",
      text: "Below the mountains, the river splits into many shifting channels within a partly confined valley. It then narrows through a confined valley near the headworks, before spreading out again into a wide braided river on the open plain.",
      image: RiverZones,
    },
    {
      heading: "A satellite record from 1988 to 2026",
      text: "Images from Landsat 5, 8 and 9 were combined into one long record of the river. This makes it possible to follow channel movement, erosion and deposition in a consistent way, even where field measurements are limited.",
      image: LandsatWorkflow,
    },
  ],
  gallery: [Driftwood, FloodMark, BasinMap],
};

export default function KankaiRiver() {
  return <ProjectCardTemplate project={PROJECT} />;
}
