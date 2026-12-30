// Content for the eight Research Field pages (/Research/<slug>).
// Each field is rendered by ResearchFieldTemplate.jsx; the Research landing page
// also reads title, desc and cardImage from here.
//
// relatedProjects lists slugs from ./projects.js.

import {
  FaWater,
  FaChartLine,
  FaMapMarkedAlt,
  FaBell,
  FaCloudRain,
  FaRoad,
  FaArchway,
  FaDraftingCompass,
  FaTint,
  FaSeedling,
  FaFaucet,
  FaBolt,
  FaMountain,
  FaSearchDollar,
  FaThermometerHalf,
  FaGlobeAsia,
  FaBalanceScale,
  FaLayerGroup,
  FaUmbrellaBeach,
  FaBrain,
  FaRobot,
  FaProjectDiagram,
  FaDatabase,
  FaCode,
  FaCloud,
  FaMap,
  FaHouseDamage,
  FaShieldAlt,
  FaWaveSquare,
  FaSatelliteDish,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaRulerCombined,
} from "react-icons/fa";

// Hero / overview / figure images
import floodHero from "../../assets/home-bg/home-bg-5.jpg";
import floodOverview from "../../assets/research/field/field_0.png";
import floodMap from "../../assets/home-bg/purpose/flood_map.png";
import floodPursat from "../../assets/home-bg/flood_pursat.jpg";

import infraHero from "../../assets/home-bg-2.jpg";
import infraOverview from "../../assets/research/field/field_2.png";
import infraRoadOvertop from "../../assets/home-bg/home-bg-6.jpg";
import infraRoadBreach from "../../assets/home-bg/home-bg-4.JPG";

import sourceHero from "../../assets/home-bg.jpg";
import sourceOverview from "../../assets/home-bg/purpose/data.png";

import hydroHero from "../../assets/research/field/field_4.jpg";
import hydroOverview from "../../assets/research/field/field_3.png";

import climateHero from "../../assets/home-bg/home-bg-3.JPG";
import climateOverview from "../../assets/research/field/field_5.png";
import climateEra5 from "../../assets/project/field_2.png";

import rsHero from "../../assets/home-bg/home-bg-7.jpg";
import rsOverview from "../../assets/research/field/field_6.png";
import rsRainfall from "../../assets/home-bg/purpose/satelltie_rain.jpg";

import aiHero from "../../assets/home-bg/contact.jpg";
import aiOverview from "../../assets/research/field/field_7.png";
import aiRadarSystem from "../../assets/research/field/field_1.png";

import geoHero from "../../assets/research/hero-banner.png";
import geoOverview from "../../assets/research/field/field_9.jpg";

// Card images on the /Research landing page (unchanged from before)
import card0 from "../../assets/research/field/field_0.png";
import card2 from "../../assets/research/field/field_2.png";
import card3 from "../../assets/research/field/field_3.png";
import card4 from "../../assets/research/field/field_4.jpg";
import card5 from "../../assets/research/field/field_5.png";
import card6 from "../../assets/research/field/field_6.png";
import card7 from "../../assets/research/field/field_7.png";
import card9 from "../../assets/research/field/field_9.jpg";

export const RESEARCH_FIELDS = [
  /* ------------------------------------------------------------ */
  {
    slug: "flood-modeling",
    title: "Flood Modeling & Risk Analysis",
    desc: "Hydrological and hydraulic flood models, hazard and damage assessment, and forecasting support for river and floodplain systems.",
    cardImage: card0,
    heroImage: floodHero,
    tagline:
      "Understanding how floods form, where water goes, and what it costs communities — so that we can plan for it.",
    overviewImage: floodOverview,
    overviewCaption:
      "Simulated flood depth across a river basin, with observed and simulated discharge used to validate the model.",
    overview: [
      "Floods are the most frequent and damaging natural hazard in Cambodia and across Southeast Asia. Every monsoon season, rivers such as the Mekong, Tonle Sap and their tributaries inundate farmland, roads and towns, affecting livelihoods and food security.",
      "CWIL builds rainfall-runoff and inundation models that turn rainfall into river flow, flood extent, depth and duration. We use these models to estimate design floods, map hazards, quantify damage to crops and infrastructure, and test how flood risk will change under future climate.",
    ],
    challenges: [
      {
        title: "Sparse observations",
        text: "Many basins have few rain gauges and discharge stations, so models must combine ground data with satellite rainfall and reanalysis products.",
      },
      {
        title: "Large, flat floodplains",
        text: "In the Tonle Sap and Mekong lowlands, floods spread slowly over wide areas and last for weeks, which requires models that represent both runoff and inundation.",
      },
      {
        title: "Changing extremes",
        text: "Climate change and land-use change are shifting flood magnitudes, so designs based only on past records may no longer be safe.",
      },
    ],
    capabilities: [
      {
        icon: FaCloudRain,
        title: "Rainfall-Runoff Modeling",
        text: "Basin-scale hydrological models (HEC-HMS, RRI) calibrated with observed discharge to simulate flood hydrographs.",
      },
      {
        icon: FaWater,
        title: "Hydraulic & Inundation Modeling",
        text: "1D/2D hydraulic models (HEC-RAS, iRIC, RRI) to compute water levels, velocities, flood extent and depth.",
      },
      {
        icon: FaChartLine,
        title: "Design Flood Estimation",
        text: "Frequency analysis and return-period floods (e.g. 100-year) for the design of bridges, culverts and river structures.",
      },
      {
        icon: FaMapMarkedAlt,
        title: "Flood Hazard Mapping",
        text: "Maps of flood depth, duration and extent for different return periods to support planning and zoning.",
      },
      {
        icon: FaHouseDamage,
        title: "Flood Damage Assessment",
        text: "Depth–duration–damage functions for crops and assets to estimate losses under different flood scenarios.",
      },
      {
        icon: FaBell,
        title: "Forecasting Support",
        text: "Hydrological inputs and data workflows that support flood forecasting and early warning systems.",
      },
    ],
    approach: [
      {
        title: "Data Collection",
        text: "Gather rainfall, discharge, water level, topography and land-use data, complemented by satellite rainfall (GSMaP, GPM, ERA5).",
      },
      {
        title: "Model Setup",
        text: "Delineate the basin, build the hydrological and hydraulic models, and correct biases in rainfall inputs.",
      },
      {
        title: "Calibration & Validation",
        text: "Compare simulated and observed discharge and water levels to ensure the model reproduces real floods.",
      },
      {
        title: "Scenario Analysis",
        text: "Simulate design floods, future climate and countermeasures to compare risks and options.",
      },
      {
        title: "Risk Communication",
        text: "Deliver hazard maps, damage estimates and design values in formats engineers and decision-makers can use.",
      },
    ],
    tools: [
      "HEC-HMS",
      "HEC-RAS",
      "RRI Model",
      "iRIC",
      "GSMaP / GPM / ERA5",
      "Python",
      "GIS",
    ],
    figures: [
      {
        image: floodMap,
        caption:
          "Simulated flood depth in the Pursat River Basin, Cambodia, from a Rainfall-Runoff-Inundation (RRI) model.",
      },
      {
        image: floodPursat,
        caption:
          "Flooded streets in Pursat town — the kind of event our models are designed to reproduce and anticipate.",
      },
    ],
    relatedProjects: [
      "cambodia-rural-road-connectivity",
      "indonesia-flood-control-master-plan",
      "pursat-flood-rice-damage",
      "pasig-potrero-bridge",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "water-infrastructure",
    title: "Water Infrastructure & Drainage",
    desc: "Hydraulic design and assessment of culverts, bridges, drainage networks, irrigation headworks and flood protection structures.",
    cardImage: card2,
    heroImage: infraHero,
    tagline:
      "Designing roads, bridges, drainage and irrigation works that keep functioning when the water rises.",
    overviewImage: infraOverview,
    overviewCaption:
      "Hydraulic analysis of high water levels at a bridge section with the existing and the proposed structure.",
    overview: [
      "Roads, bridges, culverts, canals and headworks are the backbone of rural development, but they are often the first assets to fail during floods. Undersized culverts, scour at bridge piers and riverbed degradation around weirs can cut off communities and destroy years of investment.",
      "CWIL provides the hydrological and hydraulic analysis behind resilient infrastructure: estimating design discharges, sizing openings, checking water levels and velocities, assessing scour and river morphology, and recommending climate-resilient design measures.",
    ],
    challenges: [
      {
        title: "Undersized drainage",
        text: "Culverts and bridges designed with limited data or outdated rainfall can be overtopped, damaging roads and isolating villages.",
      },
      {
        title: "Dynamic riverbeds",
        text: "Erosion, sediment deposition and riverbed degradation threaten the foundations of bridges, weirs and irrigation intakes.",
      },
      {
        title: "Future climate loads",
        text: "Infrastructure built today must withstand the heavier rainfall and higher floods expected over its design life.",
      },
    ],
    capabilities: [
      {
        icon: FaRoad,
        title: "Road Drainage & Culvert Design",
        text: "Catchment-based design discharges and hydraulic sizing of culverts along rural and national roads.",
      },
      {
        icon: FaArchway,
        title: "Bridge Hydraulics",
        text: "Water levels, velocities, freeboard and local scour at bridge piers for different flood probabilities.",
      },
      {
        icon: FaMountain,
        title: "River Morphology & Sediment",
        text: "Assessment of erosion, deposition and riverbed degradation using cross-sections, models and satellite imagery.",
      },
      {
        icon: FaSeedling,
        title: "Irrigation Headworks",
        text: "Hydraulic and morphological analysis around weirs and intakes to protect irrigation water supply.",
      },
      {
        icon: FaShieldAlt,
        title: "Flood Protection Measures",
        text: "Evaluation of river training works, protection widths and structural countermeasures.",
      },
      {
        icon: FaDraftingCompass,
        title: "Climate-Resilient Design",
        text: "Design criteria adjusted for future rainfall and flood scenarios, with practical recommendations for detailed design.",
      },
    ],
    approach: [
      {
        title: "Site & Catchment Review",
        text: "Map catchments, existing structures and past flood damage using GIS, surveys and site information.",
      },
      {
        title: "Design Hydrology",
        text: "Estimate design floods for each structure, including climate change adjustments where required.",
      },
      {
        title: "Hydraulic Analysis",
        text: "Model water levels, velocities and scour for existing and proposed structures.",
      },
      {
        title: "Option Comparison",
        text: "Compare alternative openings, layouts and protection measures for safety and cost.",
      },
      {
        title: "Design Recommendations",
        text: "Provide design values, drawings inputs and technical reports for detailed engineering design.",
      },
    ],
    tools: [
      "HEC-RAS",
      "HEC-HMS",
      "RRI Model",
      "iRIC",
      "GIS",
      "Landsat / Sentinel-2",
      "Python",
    ],
    figures: [
      {
        image: infraRoadOvertop,
        caption:
          "Floodwater overtopping a road crossing — a common failure where drainage capacity is insufficient.",
      },
      {
        image: infraRoadBreach,
        caption:
          "A road embankment breached by floodwater, cutting access for surrounding communities.",
      },
    ],
    relatedProjects: [
      "cambodia-rural-road-connectivity",
      "pasig-potrero-bridge",
      "kankai-river-morphology",
      "oi-river-sediment-management",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "water-source",
    title: "Water Source Assessment",
    desc: "Evaluation of surface water availability, catchment conditions and supply reliability for water supply and irrigation.",
    cardImage: card3,
    heroImage: sourceHero,
    tagline:
      "Finding reliable water for homes, farms and industry — today and under a changing climate.",
    overviewImage: sourceOverview,
    overviewCaption:
      "Observed and simulated river discharge at a gauging station in Pursat Province, used to assess water availability.",
    overview: [
      "Safe and reliable water supply starts with knowing how much water a source can provide, and when. In Cambodia and the wider region, many rural water systems and irrigation schemes depend on rivers and reservoirs whose flow varies strongly between the wet and dry seasons.",
      "CWIL assesses catchments and water sources to support water supply utilities, irrigation planning and investment decisions. We combine hydrological analysis, land-use mapping and climate projections to estimate water availability, demand and supply reliability.",
    ],
    challenges: [
      {
        title: "Strong seasonality",
        text: "Rivers that flood in the wet season can run low in the dry season, exactly when demand for drinking water and irrigation is highest.",
      },
      {
        title: "Competing demands",
        text: "Drinking water, irrigation, industry and ecosystems all rely on the same sources, so allocation needs a clear water balance.",
      },
      {
        title: "Data-poor catchments",
        text: "Small catchments are often ungauged, requiring regionalization methods and satellite data to estimate flows.",
      },
    ],
    capabilities: [
      {
        icon: FaTint,
        title: "Water Availability Analysis",
        text: "Flow duration curves, low-flow statistics and dependable flows for river intakes and reservoirs.",
      },
      {
        icon: FaMap,
        title: "Catchment Assessment",
        text: "Delineation of catchments and analysis of topography, land use and environmental conditions.",
      },
      {
        icon: FaSeedling,
        title: "Agricultural Water Use Mapping",
        text: "Satellite-based mapping of paddy areas and cropping patterns to estimate irrigation demand.",
      },
      {
        icon: FaFaucet,
        title: "Water Supply System Planning",
        text: "Source selection, reservoir location and technical support for water supply operators and feasibility studies.",
      },
      {
        icon: FaBalanceScale,
        title: "Supply Reliability & Demand",
        text: "Comparison of available water against current and future demand under different scenarios.",
      },
      {
        icon: FaThermometerHalf,
        title: "Climate Risk to Water Sources",
        text: "Assessment of how future climate may change water availability and the resilience of supply systems.",
      },
    ],
    approach: [
      {
        title: "Catchment Characterization",
        text: "Delineate the catchment and map land use, soils and existing water uses with GIS and satellite imagery.",
      },
      {
        title: "Flow Estimation",
        text: "Analyse rainfall and discharge records, or estimate flows at ungauged sites using hydrological models and regional methods.",
      },
      {
        title: "Demand Assessment",
        text: "Estimate domestic, agricultural and other water demands now and in the future.",
      },
      {
        title: "Reliability & Climate Check",
        text: "Test supply reliability under dry years and future climate scenarios.",
      },
      {
        title: "Recommendations",
        text: "Advise on source options, intake and storage requirements, and risk-reduction measures.",
      },
    ],
    tools: [
      "HEC-HMS",
      "HEC-RAS",
      "Flow Duration Curves",
      "MODIS",
      "Landsat / Sentinel-2",
      "CMIP5 / CMIP6",
      "GIS",
      "Python",
    ],
    figures: [],
    relatedProjects: [
      "chattogram-water-supply",
      "staung-catchment-assessment",
      "cambodia-3i-water-supply",
      "madagascar-irrigation-survey",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "hydropower",
    title: "Hydropower & River Analysis",
    desc: "GIS-based hydropower site screening, flow duration analysis, energy potential estimation and hydrological due diligence.",
    cardImage: card4,
    heroImage: hydroHero,
    tagline:
      "Identifying where rivers can generate clean, reliable energy — and checking that the water will be there.",
    overviewImage: hydroOverview,
    overviewCaption:
      "DEM-based delineation of a potential reservoir area upstream of a candidate dam site (red point).",
    overview: [
      "Hydropower is a key source of renewable energy across Asia, supporting national targets for clean electricity and energy security. Its performance depends directly on topography and river flow, so good projects begin with careful screening and sound hydrology.",
      "CWIL develops automated GIS and Python workflows that scan entire river networks for run-of-river, reservoir and pumped-storage opportunities. We estimate head, discharge and power potential, and assess how hydrological variability and climate change affect generation.",
    ],
    challenges: [
      {
        title: "Large search areas",
        text: "Manually reviewing thousands of kilometres of river for viable sites is slow; systematic, automated screening is needed.",
      },
      {
        title: "Ungauged rivers",
        text: "Many candidate sites have no flow records, so discharge must be transferred from gauged basins or modeled.",
      },
      {
        title: "Long-term uncertainty",
        text: "Plants operate for decades, so investors need to understand how climate change may alter future flows and energy output.",
      },
    ],
    capabilities: [
      {
        icon: FaSearchDollar,
        title: "Automated Site Screening",
        text: "Python and GIS tools that identify run-of-river, reservoir and pumped-storage sites at basin to national scale.",
      },
      {
        icon: FaMountain,
        title: "DEM & River Profile Analysis",
        text: "Watershed delineation, river profiles and head estimation to locate intakes and powerhouses.",
      },
      {
        icon: FaWaveSquare,
        title: "Flow Duration Analysis",
        text: "Flow duration curves and catchment area ratio methods to estimate design discharge at ungauged sites.",
      },
      {
        icon: FaBolt,
        title: "Energy Potential Estimation",
        text: "Installed capacity and generation estimates to rank candidate sites by technical performance.",
      },
      {
        icon: FaClipboardCheck,
        title: "Hydrological Due Diligence",
        text: "Review of rainfall, discharge and generation records for existing plants to support investment decisions.",
      },
      {
        icon: FaDatabase,
        title: "Hydropower Inventory",
        text: "Structured GIS databases and web portal inputs documenting potential sites for planners and developers.",
      },
    ],
    approach: [
      {
        title: "Basin & DEM Processing",
        text: "Build the river network, catchments and longitudinal profiles from elevation data.",
      },
      {
        title: "Candidate Site Search",
        text: "Automatically scan the network for locations with sufficient head and catchment area.",
      },
      {
        title: "Discharge Estimation",
        text: "Derive flow duration curves and design flows from gauges, models or regionalization.",
      },
      {
        title: "Potential & Screening",
        text: "Estimate capacity and energy, then filter sites using technical and performance criteria.",
      },
      {
        title: "Inventory & Reporting",
        text: "Compile results into GIS inventories, maps and technical reports.",
      },
    ],
    tools: [
      "Python",
      "GIS",
      "DEM Analysis",
      "Flow Duration Curves",
      "HEC-HMS",
      "CMIP6 (SSP2-4.5, SSP5-8.5)",
    ],
    figures: [],
    relatedProjects: [
      "philippines-hydropower-inventory",
      "sarawak-cascade-hydropower",
      "vietnam-hydropower-due-diligence",
      "vu-gia-thu-bon-dams",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "climate-change",
    title: "Climate Change Impact Assessment",
    desc: "CMIP5/CMIP6 climate projections, bias correction and hydrological impact analysis for floods, water supply and infrastructure.",
    cardImage: card5,
    heroImage: climateHero,
    tagline:
      "Translating global climate projections into local numbers engineers and planners can design with.",
    overviewImage: climateOverview,
    overviewCaption:
      "Projected change in surface air temperature under SSP scenarios (Source: World Bank Climate Change Knowledge Portal, CMIP6).",
    overview: [
      "Climate change is altering rainfall intensity, river flows and sea levels, with Southeast Asia among the most exposed regions in the world. Infrastructure and water systems designed using historical data alone may not perform safely over their design life.",
      "CWIL evaluates global climate models, corrects their biases, and runs them through hydrological and hydraulic models to quantify future changes in floods, water availability and hydropower generation. Our results feed directly into design values and adaptation planning.",
    ],
    challenges: [
      {
        title: "Model uncertainty",
        text: "Dozens of global climate models give different answers; selecting and combining them requires careful evaluation.",
      },
      {
        title: "Scale mismatch",
        text: "Global models are coarse, while engineering decisions are made at the scale of a catchment or a single structure.",
      },
      {
        title: "From projection to design",
        text: "Decision-makers need practical outputs — design floods, change factors and risk levels — not raw climate data.",
      },
    ],
    capabilities: [
      {
        icon: FaGlobeAsia,
        title: "GCM Evaluation & Selection",
        text: "Systematic evaluation of CMIP5 and CMIP6 global climate models for a project region.",
      },
      {
        icon: FaBalanceScale,
        title: "Bias Correction",
        text: "Correction of model and satellite rainfall against observations before use in impact models.",
      },
      {
        icon: FaThermometerHalf,
        title: "Scenario Analysis",
        text: "Future climate under RCP2.6 / RCP8.5 and SSP2-4.5 / SSP5-8.5 pathways for near- and mid-century periods.",
      },
      {
        icon: FaWater,
        title: "Hydrological Impact Modeling",
        text: "Changes in flood magnitude, low flows and water availability using HEC-HMS, RRI and other models.",
      },
      {
        icon: FaShieldAlt,
        title: "Climate Risk Assessment",
        text: "Risks to water supply, roads, bridges and hydropower assets under future conditions.",
      },
      {
        icon: FaCloud,
        title: "Cloud-based Climate Workflows",
        text: "Automated climate analysis pipelines and data storage on Amazon Web Services (AWS).",
      },
    ],
    approach: [
      {
        title: "Baseline Climate",
        text: "Characterize historical rainfall and temperature using station, satellite and reanalysis data.",
      },
      {
        title: "Model Evaluation",
        text: "Assess how well each global climate model reproduces the local climate.",
      },
      {
        title: "Downscaling & Bias Correction",
        text: "Adjust projections to local conditions and derive future rainfall series or change factors.",
      },
      {
        title: "Impact Simulation",
        text: "Run hydrological and hydraulic models under future scenarios.",
      },
      {
        title: "Adaptation Inputs",
        text: "Provide climate-adjusted design values and recommendations for resilient design.",
      },
    ],
    tools: [
      "CMIP5",
      "CMIP6",
      "RCP / SSP Scenarios",
      "ERA5",
      "Bias Correction",
      "HEC-HMS",
      "AWS",
      "Python",
    ],
    figures: [
      {
        image: climateEra5,
        caption:
          "Monthly global surface temperature increase above pre-industrial levels (Source: Copernicus Climate Change Service / ECMWF, ERA5).",
      },
    ],
    relatedProjects: [
      "climate-change-data-research",
      "vietnam-hydropower-due-diligence",
      "chattogram-water-supply",
      "cambodia-rural-road-connectivity",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "remote-sensing",
    title: "Remote Sensing & Satellite Observation",
    desc: "Satellite-based monitoring of water extent, river morphology, shorelines, land cover and rainfall.",
    cardImage: card6,
    heroImage: rsHero,
    tagline:
      "Seeing rivers, coasts and landscapes change from space — consistently, over decades and across borders.",
    overviewImage: rsOverview,
    overviewCaption:
      "Earth observation satellites provide free, repeated imagery of every river basin and coastline.",
    overview: [
      "Field surveys are essential but expensive, and they cannot cover entire basins or capture decades of change. Earth observation satellites such as Landsat, Sentinel-2 and MODIS fill this gap, providing consistent imagery from the 1980s to the present.",
      "CWIL processes multi-temporal satellite imagery to map water bodies, river channels, shorelines, land cover and cropping patterns. These observations reveal long-term trends, support model calibration, and provide evidence where ground data are scarce.",
    ],
    challenges: [
      {
        title: "Data gaps on the ground",
        text: "Many rivers and coasts are rarely surveyed, leaving decision-makers without up-to-date information.",
      },
      {
        title: "Clouds and seasons",
        text: "Tropical cloud cover and seasonal changes make it difficult to build clean, comparable time series.",
      },
      {
        title: "From pixels to decisions",
        text: "Raw imagery must be converted into reliable maps and indicators that engineers and planners can trust.",
      },
    ],
    capabilities: [
      {
        icon: FaWater,
        title: "Water & River Extent Mapping",
        text: "Water indices such as NDWI to extract rivers, lakes and flooded areas over time.",
      },
      {
        icon: FaMountain,
        title: "River Morphology Change",
        text: "Channel migration, erosion and deposition from multi-decadal imagery.",
      },
      {
        icon: FaUmbrellaBeach,
        title: "Shoreline & Coastal Monitoring",
        text: "Automatic shoreline extraction and coastal change analysis for islands and coastlines.",
      },
      {
        icon: FaLayerGroup,
        title: "Land Cover Classification",
        text: "Mapping of vegetation, water, built-up areas and land-cover change for catchments and deltas.",
      },
      {
        icon: FaSeedling,
        title: "Agricultural Mapping",
        text: "Seasonal paddy and cropping-pattern maps from time-series satellite data.",
      },
      {
        icon: FaSatelliteDish,
        title: "Satellite Rainfall Analysis",
        text: "Use of GSMaP, GPM and ERA5 rainfall products where rain gauges are sparse.",
      },
    ],
    approach: [
      {
        title: "Image Acquisition",
        text: "Select Landsat, Sentinel-2, MODIS or commercial imagery suited to the area and period.",
      },
      {
        title: "Pre-processing",
        text: "Cloud masking, compositing and correction to build consistent image time series.",
      },
      {
        title: "Classification & Indices",
        text: "Apply spectral indices and machine learning to map water, land cover and shorelines.",
      },
      {
        title: "Change Detection",
        text: "Compare results across years to quantify trends and hotspots.",
      },
      {
        title: "Validation & Delivery",
        text: "Check against field data and deliver maps, statistics and monitoring tools.",
      },
    ],
    tools: [
      "Landsat",
      "Sentinel-2",
      "MODIS",
      "NDWI",
      "GSMaP / GPM",
      "Machine Learning",
      "Python",
      "GIS",
    ],
    figures: [
      {
        image: rsRainfall,
        caption:
          "Satellites measure rainfall from space, complementing sparse ground-based rain gauges.",
      },
    ],
    relatedProjects: [
      "maldives-climate-resilient-islands",
      "kankai-river-morphology",
      "indonesia-coastal-conservation",
      "staung-catchment-assessment",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "data-science",
    title: "AI & Data Science for Water",
    desc: "Machine learning for image classification, shoreline extraction and hydrological prediction, built on reproducible data pipelines.",
    cardImage: card7,
    heroImage: aiHero,
    tagline:
      "Using machine learning to turn large volumes of water and satellite data into faster, more consistent answers.",
    overviewImage: aiOverview,
    overviewCaption:
      "Concept of a deep learning (CNN) model that uses radar rainfall observations to support flood forecasting.",
    overview: [
      "Water management now produces more data than ever — satellite archives, radar rainfall, sensor networks and model outputs. Making sense of this information manually is slow and inconsistent.",
      "CWIL applies machine learning and data science to automate repetitive interpretation tasks, such as classifying land cover in river channels or extracting shorelines, and to explore data-driven approaches to hydrological prediction. We focus on methods that are transparent, validated and transferable to local teams.",
    ],
    challenges: [
      {
        title: "Too much data, too little time",
        text: "Decades of satellite imagery and sensor records cannot be interpreted manually at the speed decisions require.",
      },
      {
        title: "Consistency",
        text: "Manual interpretation varies between analysts; automated methods give repeatable results across sites and years.",
      },
      {
        title: "Trust and transfer",
        text: "AI tools must be validated against field data and understood by local staff to be used in practice.",
      },
    ],
    capabilities: [
      {
        icon: FaLayerGroup,
        title: "Supervised Classification",
        text: "Machine learning models that classify vegetation and land cover in river channels from satellite imagery.",
      },
      {
        icon: FaProjectDiagram,
        title: "Unsupervised Clustering",
        text: "Clustering-based methods for automatic shoreline extraction and land-cover change analysis.",
      },
      {
        icon: FaBrain,
        title: "Deep Learning Research",
        text: "Exploration of neural network approaches for rainfall and flood prediction from radar and satellite data.",
      },
      {
        icon: FaChartLine,
        title: "Time-series Analytics",
        text: "Analysis of long rainfall, discharge and satellite records to detect trends and anomalies.",
      },
      {
        icon: FaRobot,
        title: "Automation Pipelines",
        text: "Reproducible Python workflows that process data and models with minimal manual effort.",
      },
      {
        icon: FaChalkboardTeacher,
        title: "Training & Technology Transfer",
        text: "Hands-on training so that partner agencies can operate and maintain AI-based tools.",
      },
    ],
    approach: [
      {
        title: "Problem Definition",
        text: "Identify a repetitive or data-heavy task where automation adds real value.",
      },
      {
        title: "Training Data",
        text: "Prepare labelled samples from imagery, field surveys and existing maps.",
      },
      {
        title: "Model Development",
        text: "Train and tune machine learning models, comparing them with simpler baselines.",
      },
      {
        title: "Validation",
        text: "Test accuracy on independent data and inspect errors with domain experts.",
      },
      {
        title: "Deployment & Training",
        text: "Package the workflow and train users to apply it in routine monitoring.",
      },
    ],
    tools: [
      "Python",
      "Supervised ML",
      "Clustering",
      "Deep Learning (CNN)",
      "Landsat / Sentinel-2",
      "AWS",
    ],
    figures: [
      {
        image: aiRadarSystem,
        caption:
          "Concept of a radar-based rainfall forecasting and flood warning system, from observation to dissemination.",
      },
    ],
    relatedProjects: [
      "river-channel-machine-learning",
      "maldives-climate-resilient-islands",
      "staung-catchment-assessment",
      "pasig-potrero-bridge",
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "geospatial",
    title: "Geospatial Analysis & Software Development",
    desc: "Automated GIS workflows, spatial databases, cloud processing and web mapping tools for water projects.",
    cardImage: card9,
    heroImage: geoHero,
    tagline:
      "Building the spatial data, code and tools that connect analysis to the people who need it.",
    overviewImage: geoOverview,
    overviewCaption:
      "Layered geospatial data — terrain, hydrology, land use and infrastructure — brought together for analysis.",
    overview: [
      "Almost every water problem is spatial: where rain falls, where rivers flow, where people and assets are exposed. Geographic Information Systems (GIS) bring these layers together, but large projects need more than desktop mapping.",
      "CWIL develops automated geospatial workflows in Python, organizes project data into structured spatial databases, runs heavy processing in the cloud, and prepares data for web portals that make results accessible to clients and the public.",
    ],
    challenges: [
      {
        title: "Fragmented data",
        text: "Project data are often scattered across formats, projections and folders, making analysis slow and error-prone.",
      },
      {
        title: "Scale",
        text: "National inventories and multi-decadal analyses involve volumes of data that manual GIS work cannot handle.",
      },
      {
        title: "Access",
        text: "Results locked in reports and desktop files are hard for decision-makers to explore and reuse.",
      },
    ],
    capabilities: [
      {
        icon: FaMap,
        title: "Spatial Analysis",
        text: "Watershed delineation, flow direction and accumulation, overlay and proximity analysis.",
      },
      {
        icon: FaCode,
        title: "Python Geoprocessing",
        text: "Automated scripts and tools that run complex GIS workflows reliably and repeatably.",
      },
      {
        icon: FaDatabase,
        title: "Spatial Data Management",
        text: "Organized GIS databases and data inventories for hydrology, hydraulics and infrastructure.",
      },
      {
        icon: FaCloud,
        title: "Cloud Processing",
        text: "Model workflows and data storage on Amazon Web Services for large analyses.",
      },
      {
        icon: FaMapMarkedAlt,
        title: "Web Mapping & Portals",
        text: "Preparation of GIS data and interactive maps for web portals and dashboards.",
      },
      {
        icon: FaRulerCombined,
        title: "Mapping & Cartography",
        text: "Clear, publication-quality maps for reports, presentations and stakeholder engagement.",
      },
    ],
    approach: [
      {
        title: "Requirements",
        text: "Understand the questions users need answered and the data available.",
      },
      {
        title: "Data Integration",
        text: "Collect, clean and harmonize spatial data into a consistent database.",
      },
      {
        title: "Workflow Automation",
        text: "Develop Python tools that perform the analysis end to end.",
      },
      {
        title: "Visualization",
        text: "Produce maps, dashboards and web-ready layers.",
      },
      {
        title: "Handover",
        text: "Document the tools and train users to maintain and extend them.",
      },
    ],
    tools: [
      "Python",
      "GIS",
      "Spatial Databases",
      "AWS",
      "Web Mapping",
      "React",
    ],
    figures: [],
    relatedProjects: [
      "philippines-hydropower-inventory",
      "sarawak-cascade-hydropower",
      "madagascar-irrigation-survey",
      "climate-change-data-research",
    ],
  },
];

export const getResearchField = (slug) =>
  RESEARCH_FIELDS.find((field) => field.slug === slug);
