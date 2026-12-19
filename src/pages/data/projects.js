import fieldImage_0 from "../../assets/research/field/field_0.png";
import fieldImage_1 from "../../assets/research/field/field_1.png";
import fieldImage_2 from "../../assets/research/field/field_2.png";
import fieldImage_3 from "../../assets/research/field/field_3.png";
import fieldImage_4 from "../../assets/research/field/field_4.png";
import fieldImage_5 from "../../assets/research/field/field_5.png";
import fieldImage_6 from "../../assets/research/field/field_6.png";
import fieldImage_7 from "../../assets/research/field/field_7.png";
import fieldImage_9 from "../../assets/research/field/field_9.png";

import KankaiRiver from "../ProjectCard/KankaiRiver";
import SarawakHydropower from "../ProjectCard/SarawakHydropower";
import PhilippinesHydropowerInventory from "../ProjectCard/PhilippinesHydropowerInventory";
import VietnamHydropowerTDD from "../ProjectCard/VietnamHydropowerTDD";
import IndonesiaFloodMasterPlan from "../ProjectCard/IndonesiaFloodMasterPlan";
import CambodiaRuralRoad from "../ProjectCard/CambodiaRuralRoad";
import PasigPotreroBridge from "../ProjectCard/PasigPotreroBridge";
import MadagascarIrrigation from "../ProjectCard/MadagascarIrrigation";
import ChattogramWaterSupply from "../ProjectCard/ChattogramWaterSupply";
import ClimateDataResearch from "../ProjectCard/ClimateDataResearch";
import VuGiaThuBonDams from "../ProjectCard/VuGiaThuBonDams";
import StaungCatchment from "../ProjectCard/StaungCatchment";
import MaldivesClimateResilience from "../ProjectCard/MaldivesClimateResilience";
import RiverChannelML from "../ProjectCard/RiverChannelML";
import OiRiverSediment from "../ProjectCard/OiRiverSediment";
import IndonesiaCoastalConservation from "../ProjectCard/IndonesiaCoastalConservation";
import PursatFloodRice from "../ProjectCard/PursatFloodRice";
import Cambodia3iWaterSupply from "../ProjectCard/Cambodia3iWaterSupply";

// `year` = start year of the assignment (used for grouping/filtering on the Projects page).
export const PROJECTS = [
  {
    slug: "kankai-river-morphology",
    title: "Kankai River Morphology Analysis",
    page: KankaiRiver,
    country: "Nepal",
    year: "2026",
    theme: "River Morphology",
    type: "Research",
    image: fieldImage_0,
    desc: "Long-term satellite-based analysis of river migration, erosion, deposition, and sediment dynamics.",
  },
  {
    slug: "sarawak-cascade-hydropower",
    title: "Cascade Hydropower Feasibility Study in Sarawak",
    page: SarawakHydropower,
    country: "Malaysia",
    year: "2026",
    theme: "Hydropower",
    type: "Feasibility Study",
    image: fieldImage_4,
    desc: "GIS- and Python-based screening of run-of-river hydropower sites in the Balui River Basin.",
  },
  {
    slug: "philippines-hydropower-inventory",
    title: "Hydropower Potential Site Inventory in the Philippines",
    page: PhilippinesHydropowerInventory,
    country: "Philippines",
    year: "2025",
    theme: "Hydropower",
    type: "Consulting",
    image: fieldImage_1,
    desc: "Nationwide GIS inventory of run-of-river, reservoir, and pumped-storage sites of 100 MW or more.",
  },
  {
    slug: "vietnam-hydropower-due-diligence",
    title: "Hydropower Technical Due Diligence in Vietnam",
    page: VietnamHydropowerTDD,
    country: "Vietnam",
    year: "2025",
    theme: "Hydropower",
    type: "Consulting",
    image: fieldImage_2,
    desc: "Hydrological and climate change assessment of four run-of-river hydropower plants in Son La.",
  },
  {
    slug: "indonesia-flood-control-master-plan",
    title: "Flood Control Master Plan in Indonesia",
    page: IndonesiaFloodMasterPlan,
    country: "Indonesia",
    year: "2025",
    theme: "Flood Modeling",
    type: "Consulting",
    image: fieldImage_3,
    desc: "Satellite rainfall bias correction and HEC-HMS flood hydrology of the Citarum River Basin under climate change.",
  },
  {
    slug: "cambodia-rural-road-connectivity",
    title: "Rural Road Connectivity Improvement Project",
    page: CambodiaRuralRoad,
    country: "Cambodia",
    year: "2024",
    theme: "Flood & Drainage",
    type: "Consulting",
    image: fieldImage_5,
    desc: "Climate-resilient drainage design for 38 rural roads and over 1,200 culverts in the Tonle Sap region.",
  },
  {
    slug: "pasig-potrero-bridge",
    title: "Pasig-Potrero Bridge Long-Term Solution",
    page: PasigPotreroBridge,
    country: "Philippines",
    year: "2024",
    theme: "River Engineering",
    type: "Consulting",
    image: fieldImage_6,
    desc: "Design flood, hydraulic, scour, and satellite-based river morphology analysis for a bridge on a degrading river.",
  },
  {
    slug: "madagascar-irrigation-survey",
    title: "Irrigation Sector Survey in Madagascar",
    page: MadagascarIrrigation,
    country: "Madagascar",
    year: "2024",
    theme: "Irrigation",
    type: "Consulting",
    image: fieldImage_7,
    desc: "GIS basin analysis and satellite image support for identifying priority irrigation areas.",
  },
  {
    slug: "chattogram-water-supply",
    title: "Southern Chattogram Water Supply Preparatory Survey",
    page: ChattogramWaterSupply,
    country: "Bangladesh",
    year: "2023",
    theme: "Water Supply",
    type: "Consulting",
    image: fieldImage_9,
    desc: "Climate risk assessment with CMIP5/CMIP6 projections and HEC-RAS modeling for a regional water supply.",
  },
  {
    slug: "climate-change-data-research",
    title: "Climate Change Prediction and Data Research",
    page: ClimateDataResearch,
    country: "Japan",
    year: "2023",
    theme: "Climate Change",
    type: "Research",
    image: fieldImage_0,
    desc: "Cloud-based evaluation of 54 CMIP5 global climate models for overseas water resources projects.",
  },
  {
    slug: "vu-gia-thu-bon-dams",
    title: "Dam Upgrade Survey in Vu Gia – Thu Bon River Basin",
    page: VuGiaThuBonDams,
    country: "Vietnam",
    year: "2023",
    theme: "Dams",
    type: "Consulting",
    image: fieldImage_2,
    desc: "Hydrological and dam operation data collection and river flow analysis to support dam upgrading.",
  },
  {
    slug: "staung-catchment-assessment",
    title: "Catchment Assessment for Water Supply in Staung",
    page: StaungCatchment,
    country: "Cambodia",
    year: "2023",
    theme: "Water Resources",
    type: "Consulting",
    image: fieldImage_6,
    desc: "Seasonal paddy mapping and land use time-series analysis (2016–2022) with MODIS and machine learning.",
  },
  {
    slug: "maldives-climate-resilient-islands",
    title: "Climate Resilient and Safer Islands in the Maldives",
    page: MaldivesClimateResilience,
    country: "Maldives",
    year: "2022",
    theme: "Coastal Monitoring",
    type: "Consulting",
    image: fieldImage_1,
    desc: "AI-based satellite monitoring of shoreline change, coastal erosion, and coral reef conditions.",
  },
  {
    slug: "river-channel-machine-learning",
    title: "Machine Learning Classification of River Channels",
    page: RiverChannelML,
    country: "Japan",
    year: "2022",
    theme: "Remote Sensing",
    type: "Research",
    image: fieldImage_3,
    desc: "Supervised machine learning for automated classification of river channel vegetation from satellite imagery.",
  },
  {
    slug: "oi-river-sediment-management",
    title: "Oi River Comprehensive Sediment Management",
    page: OiRiverSediment,
    country: "Japan",
    year: "2022",
    theme: "Sediment Management",
    type: "Consulting",
    image: fieldImage_5,
    desc: "Cross-section analysis and iRIC hydraulic modeling to support basin-wide sediment management.",
  },
  {
    slug: "indonesia-coastal-conservation",
    title: "Coastal Conservation Survey in Indonesia",
    page: IndonesiaCoastalConservation,
    country: "Indonesia",
    year: "2021",
    theme: "Coastal Conservation",
    type: "Consulting",
    image: fieldImage_4,
    desc: "Satellite land cover classification and time-series change detection of coastal regions.",
  },
  {
    slug: "pursat-flood-rice-damage",
    title: "Flood Damage Assessment on Rice Crops in Pursat",
    page: PursatFloodRice,
    country: "Cambodia",
    year: "2018",
    theme: "Flood Damage",
    type: "Research",
    image: fieldImage_7,
    desc: "RRI flood modeling and depth–duration–damage functions for early, medium, and late maturity rice.",
  },
  {
    slug: "cambodia-3i-water-supply",
    title: "Investing in Infrastructure (3i) Water Supply Program",
    page: Cambodia3iWaterSupply,
    country: "Cambodia",
    year: "2016",
    theme: "Water Supply",
    type: "Development Program",
    image: fieldImage_9,
    desc: "Design and monitoring of commune-based water supply systems with private operators.",
  },
];
