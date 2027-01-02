import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/project/sarawak/hero.jpg";
import BasinMap from "../../assets/project/sarawak/basin-map.jpg";
import ScreeningMethod from "../../assets/project/sarawak/screening-method.jpg";
import RiverNetwork from "../../assets/project/sarawak/river-network.jpg";
import RiverProfiles from "../../assets/project/sarawak/river-profiles.jpg";
import FlowDuration from "../../assets/project/sarawak/flow-duration.jpg";
import DischargeMaps from "../../assets/project/sarawak/discharge-maps.jpg";
import PowerhouseOptimization from "../../assets/project/sarawak/powerhouse-optimization.jpg";
import DamScenarios from "../../assets/project/sarawak/dam-scenarios.jpg";
import CandidateConditions from "../../assets/project/sarawak/candidate-conditions.jpg";
import Basin3D from "../../assets/project/sarawak/basin-3d.jpg";
import Valley3D from "../../assets/project/sarawak/valley-3d.jpg";

const PROJECT = {
  title:
    "Automated Identification of Run-of-River Hydropower Potential in Sarawak, Malaysia",
  period: "Jun 2026 ~ Jul 2026",
  heroImage: Hero,
  overviewImage: BasinMap,
  overview: [
    "This project assessed the potential for run-of-river hydropower in the Balui River Basin in Sarawak, Malaysia, as part of a broader cascade hydropower feasibility study.",
    "An automated method based on GIS and Python was developed to search the whole river network for possible sites. It combines elevation data, watershed delineation, river profiles and hydrological analysis to estimate the available head, design discharge and power at each location, and to identify promising sites.",
  ],
  summary: [
    { label: "Country", value: "Malaysia" },
    { label: "Study Area", value: "Balui River Basin, Sarawak" },
    { label: "Period", value: "Jun 2026 – Jul 2026" },
    { label: "Project Type", value: "Hydropower Feasibility Study" },
    { label: "Position", value: "GIS / Hydropower Potential Assessment" },
    { label: "Tools", value: "Python, GIS, SRTM DEM" },
    { label: "Theme", value: "Run-of-River Hydropower Site Identification" },
  ],
  activities: [
    "Topographic & Watershed Analysis",
    "River Longitudinal Profile Analysis",
    "Flow-Duration Curve Analysis",
    "Automated Intake & Powerhouse Search",
    "Technical Screening of Candidate Sites",
  ],
  outputs: [
    "River Basins & River Networks",
    "River Longitudinal Profiles",
    "Design Discharge along River Channels",
    "Candidate Intake & Powerhouse Locations",
    "Hydropower Potential under Three Scenarios",
  ],
  introduction: [
    "Sarawak's steep river valleys and large river flows create opportunities for hydropower. A run-of-river plant takes water from a river at an intake, carries it along a waterway to a powerhouse downstream, and returns it to the river. The power it can produce depends mainly on two things: how much water is available, and how far the water drops between the intake and the powerhouse, known as the head.",
    "Checking every possible pair of intake and powerhouse locations by hand is slow in a large river basin. Automated screening tests the whole river network in the same way, so that the most promising sites stand out.",
    "The results are a technical screening. They do not confirm that a site is economically or environmentally feasible.",
  ],
  goalsIntro: "The project aimed to:",
  goals: [
    "Identify potential run-of-river hydropower sites throughout the Balui River Basin.",
    "Determine suitable intake and powerhouse locations based on river topography.",
    "Estimate the available discharge and hydropower generation potential.",
    "Screen and prioritize candidate sites using technical criteria.",
  ],
  methodology: [
    "Terrain and watersheds: A 30 m SRTM digital elevation model was used to delineate watersheds, extract river networks and draw river longitudinal profiles. The study area was divided into 20 subbasins so that each could be assessed in the same way.",
    "Water availability: Flow-duration curves from the Long Pilar and Kapit gauging stations were used to describe how much water is available through the year. The catchment area ratio method was then used to estimate discharge at locations without a gauge.",
    "Automated site search: For each possible intake, a Python moving-pixel search moved step by step downstream and tested each position for a powerhouse. Each combination was assessed by its gross head, waterway length and estimated power. The ratio of waterway length to head (L/H) was used to find favorable powerhouse locations.",
    "Technical screening: The study evaluated sites under three dam-height scenarios: 10, 20 and 30 m. The criteria were catchment area, available head, waterway length and an estimated power output of at least 10 MW. The catchment area and head thresholds depended on the scenario.",
  ],
  methodologyImage: ScreeningMethod,
  methodologyCaption:
    "Screening workflow and layout of a run-of-river site (concept diagram). The maps and charts under Key Findings are from the project's methodology report (June 2026), with base maps from Esri, Earthstar Geographics. The title image, basin map and 3D views were made by CWIL from open data to show the study area; in the 3D views, heights are exaggerated and rivers are highlighted in blue. Open data: contains modified Copernicus Sentinel data 2019; Copernicus DEM, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA, all rights reserved; Natural Earth.",
  findings: [
    {
      heading: "Automated screening made a basin-wide assessment possible",
      text: "The Python workflow extracted the river network of each subbasin and assessed possible run-of-river layouts along it in the same way. This gives a repeatable basis for comparing sites. The map shows one subbasin in the north of the Balui River Basin as an example, with its main river and tributaries. The maps below show the same subbasin.",
      image: RiverNetwork,
    },
    {
      heading: "River profiles show where the river drops quickly",
      text: "Each profile shows how the river rises with distance from the outlet. The thick line is the main river and the thin lines are its tributaries. In this example, the main river climbs by about 200 m between roughly 11 and 14 km from the outlet, and then stays almost flat for more than 15 km. A steep section like this can provide a large head over a short waterway.",
      image: RiverProfiles,
    },
    {
      heading: "Flow-duration curves describe how much water is available",
      text: "Flow-duration information from the Long Pilar and Kapit gauging stations was used to describe river flow for each square kilometer of catchment. The curve shows how often a given flow is reached or exceeded, and the arrows show how a maximum discharge for the plant is read from it.",
      image: FlowDuration,
    },
    {
      heading: "Discharge was estimated along every river",
      text: "Multiplying the flow per square kilometer by the catchment area gives a discharge estimate for every point on the river network, including places without a gauge. Discharge increases downstream as the catchment grows. These are estimates, not measurements at each site.",
      image: DischargeMaps,
    },
    {
      heading: "The search finds a favorable powerhouse for each intake",
      text: "For each possible intake, the algorithm tested powerhouse (PWH) positions downstream and compared the gross head (H) with the waterway length (L). A lower L/H ratio was used as an early sign of a more favorable layout. This is a technical comparison, not an economic optimization.",
      image: PowerhouseOptimization,
    },
    {
      heading: "The study assessed three dam-height scenarios",
      text: "This study identified and assessed three scenarios, with dam heights of 10, 20 and 30 m. In each one, candidate sites were checked against criteria for catchment area, available head, waterway length and a power output of at least 10 MW.",
      image: DamScenarios,
    },
    {
      heading: "Results depend strongly on the screening conditions",
      text: "Candidate layouts were screened under three conditions, based on dam height and on thresholds for catchment area, head, waterway length and power output. In the example subbasin, several river reaches meet the criteria under Condition 1, a shorter reach meets them under Condition 2, and none does under Condition 3. The maps show alternative screening results, not approved development sites.",
      image: CandidateConditions,
    },
  ],
  gallery: [BasinMap, Basin3D, Valley3D],
};

export default function SarawakHydropower() {
  return <ProjectCardTemplate project={PROJECT} />;
}
