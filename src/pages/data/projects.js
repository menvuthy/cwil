// List thumbnails (also used for social-share images and Related Projects cards)
import imgKankai from "../../assets/project/kankai/card.jpg";
import imgSarawak from "../../assets/project/sarawak/card.jpg";
import imgPhilippines from "../../assets/project/philippines-hydropower/card.jpg";
import imgClimateProjection from "../../assets/research/field/field_5.jpg";
import imgSatelliteRain from "../../assets/home-bg/purpose/satelltie_rain.jpg";
import imgRrcipFloodMap from "../../assets/research/field/field_0.jpg";
import imgGisLayers from "../../assets/research/field/field_9.jpg";
import imgEra5Temperature from "../../assets/project/field_2.png";
import imgDataNetwork from "../../assets/home-bg/contact.jpg";
import imgDischarge from "../../assets/home-bg/purpose/data.png";
import imgSatellite from "../../assets/research/field/field_6.jpg";
import imgSatelliteAnalysis from "../../assets/research/hero-banner.jpg";
import imgGravelRiver from "../../assets/home-bg.jpg";
import imgPursatFloodMap from "../../assets/home-bg/purpose/flood_map.png";
import imgSihanoukvilleFlood from "../../assets/project/sihanoukville/card.jpg";
import imgRiverChannel from "../../assets/project/river-channel/card.jpg";
import imgPasigPotrero from "../../assets/project/pasig-potrero/card.jpg";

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
import SihanoukvilleFloodHazard from "../ProjectCard/SihanoukvilleFloodHazard";

// `year` = start year of the assignment (used for grouping/filtering on the Projects page).
export const PROJECTS = [
  {
    slug: "sihanoukville-flood-hazard",
    title: "Urban Flood Hazard in Preah Sihanouk City",
    page: SihanoukvilleFloodHazard,
    country: "Cambodia",
    year: "2026",
    theme: "Flood Modeling",
    type: "Research",
    image: imgSihanoukvilleFlood,
    desc: "2D HEC-RAS modeling of how urban growth and climate change affect flooding, and where channel improvements can help.",
  },
  {
    slug: "kankai-river-morphology",
    title: "Kankai River Flood, Erosion and Morphology Study",
    page: KankaiRiver,
    country: "Nepal",
    year: "2026",
    theme: "Hydrology & River Morphology",
    type: "Research",
    image: imgKankai,
    desc: "Flood modeling, land cover change, soil erosion mapping and satellite-based river morphology for a 1,165 km² river basin in eastern Nepal.",
  },
  {
    slug: "sarawak-cascade-hydropower",
    title: "Automated Identification of Run-of-River Hydropower Potential in Sarawak",
    page: SarawakHydropower,
    country: "Malaysia",
    year: "2026",
    theme: "Hydropower & River Analysis",
    type: "Feasibility Study",
    image: imgSarawak,
    desc: "GIS- and Python-based screening of the Balui River Basin, combining terrain analysis, flow-duration curves and intake–powerhouse optimization to find promising run-of-river sites.",
  },
  {
    slug: "philippines-hydropower-inventory",
    title: "Hydropower Potential Assessment and Resource Inventory in the Philippines",
    page: PhilippinesHydropowerInventory,
    country: "Philippines",
    year: "2025",
    theme: "Hydropower & River Analysis",
    type: "Consulting",
    image: imgPhilippines,
    desc: "Nationwide screening of potential run-of-river, reservoir and pumped-storage sites of 100 MW or more, using automated Python and GIS analysis to support renewable energy planning.",
  },
  {
    slug: "vietnam-hydropower-due-diligence",
    title: "Hydropower Technical Due Diligence in Vietnam",
    page: VietnamHydropowerTDD,
    country: "Vietnam",
    year: "2025",
    theme: "Hydropower",
    type: "Consulting",
    image: imgClimateProjection,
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
    image: imgSatelliteRain,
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
    image: imgRrcipFloodMap,
    desc: "Flood, climate change and drainage analysis for 38 rural roads and over 1,200 culverts around Cambodia's Tonle Sap Lake.",
  },
  {
    slug: "pasig-potrero-bridge",
    title: "Pasig-Potrero Bridge Long-Term Solution",
    page: PasigPotreroBridge,
    country: "Philippines",
    year: "2024",
    theme: "River Engineering",
    type: "Consulting",
    image: imgPasigPotrero,
    desc: "Climate-adjusted flood, hydraulic and pier scour analysis to protect an expressway bridge where the riverbed has dropped 19 m since 2006.",
  },
  {
    slug: "madagascar-irrigation-survey",
    title: "Irrigation Sector Survey in Madagascar",
    page: MadagascarIrrigation,
    country: "Madagascar",
    year: "2024",
    theme: "Irrigation",
    type: "Consulting",
    image: imgGisLayers,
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
    image: imgEra5Temperature,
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
    image: imgDataNetwork,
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
    image: imgDischarge,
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
    image: imgSatellite,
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
    image: imgSatelliteAnalysis,
    desc: "AI-based satellite monitoring of shoreline change, coastal erosion, and coral reef conditions.",
  },
  {
    slug: "river-channel-machine-learning",
    title: "Machine Learning Classification of River Channel Land Cover",
    page: RiverChannelML,
    country: "Japan",
    year: "2022",
    theme: "Remote Sensing",
    type: "Research",
    image: imgRiverChannel,
    desc: "Automatic mapping of vegetation, bare ground and water in river channels from four-season satellite images, tested on two rivers with 86.6% and 90.5% accuracy.",
  },
  {
    slug: "oi-river-sediment-management",
    title: "Oi River Comprehensive Sediment Management",
    page: OiRiverSediment,
    country: "Japan",
    year: "2022",
    theme: "Sediment Management",
    type: "Consulting",
    image: imgGravelRiver,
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
    image: imgGisLayers,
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
    image: imgPursatFloodMap,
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
    image: imgDischarge,
    desc: "Design and monitoring of commune-based water supply systems with private operators.",
  },
];
