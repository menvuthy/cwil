import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/project/pasig-potrero/hero.jpg";
import OverviewImage from "../../assets/project/pasig-potrero/bridge-downstream.jpg";
import Workflow from "../../assets/project/pasig-potrero/workflow.jpg";
import DesignFlood from "../../assets/project/pasig-potrero/design-flood.jpg";
import WaterLevelProfile from "../../assets/project/pasig-potrero/water-level-profile.jpg";
import WaterLevelSection from "../../assets/project/pasig-potrero/water-level-section.jpg";
import WaterLevelChannel from "../../assets/project/pasig-potrero/water-level-channel.jpg";
import Alternatives from "../../assets/project/pasig-potrero/alternatives.jpg";
import Scour from "../../assets/project/pasig-potrero/scour.png";
import Location from "../../assets/project/pasig-potrero/location.jpg";
import Lidar from "../../assets/project/pasig-potrero/lidar.jpg";
import BridgeUpstream from "../../assets/project/pasig-potrero/bridge-upstream.jpg";

const PROJECT = {
  title:
    "Detailed Engineering Design of the Permanent/Long-Term Solution of Pasig-Potrero Bridge",
  period: "Jan 2024 ~ May 2024",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "The Pasig-Potrero Bridge carries the Subic-Clark-Tarlac Expressway (SCTEX) across a river fed by the slopes of Mt. Pinatubo in Central Luzon, Philippines. The riverbed at the bridge has dropped by 19 m since 2006 because of continuous extraction of volcanic material in the area, and this threatens the stability of the bridge piers.",
    "This study estimated the 100-year flood under climate change and tested how the river would behave with and without new protection structures. The results support the design of a permanent solution that holds the riverbed in place and protects the piers.",
  ],
  summary: [
    { label: "Country", value: "Philippines" },
    { label: "Location", value: "Porac, Pampanga" },
    { label: "Period", value: "Jan 2024 – May 2024" },
    { label: "Commissioned by", value: "Bases Conversion and Development Authority" },
    { label: "Project Type", value: "Detailed Design" },
    { label: "Position", value: "River Engineer / Climate Change Engineer" },
    { label: "Theme", value: "River Engineering" },
  ],
  activities: [
    "Climate Change Analysis (CMIP5 and CMIP6)",
    "Design Flood and Long-term Discharge Analysis",
    "HEC-RAS Hydraulic Modeling",
    "Pier Scour Assessment",
    "Satellite-based Morphology & Land Cover Analysis",
  ],
  outputs: [
    "Climate-adjusted Design Flood (2 to 100 years)",
    "Flood Levels and Velocities at the Bridge",
    "Comparison of Three River Protection Alternatives",
    "Scour Depths at 12 Bridge Piers",
    "Sediment Erosion Study",
  ],
  introduction: [
    "Mt. Pinatubo, about 17 km upstream of the bridge, erupted in 1991 and left vast amounts of loose volcanic sediment, known as lahar, in the Pasig-Potrero River. The river has been changing quickly ever since.",
    "Steel sheet piles were installed at the bridge as an earlier protection measure. They hold back the riverbed around the piers, but they also create a sharp drop just downstream, as the main photo shows. A long-term solution needs to control the riverbed over a longer stretch of river and remain safe during large floods in a changing climate.",
  ],
  goalsIntro: "The river and climate study aimed to:",
  goals: [
    "Determine the 100-year design flood considering climate change.",
    "Calculate flood levels and flow velocities at the bridge and the proposed river structures.",
    "Assess local scour at the bridge piers.",
    "Understand long-term river morphology and sediment erosion since 1991.",
  ],
  methodology: [
    "Rainfall records from 1973 to 2024 and new water level data were collected for the Pampanga River Basin. HEC-HMS results from earlier studies were updated to obtain design floods, using climate projections for 2036–2065 under a high-emission scenario (RCP8.5). The SHER model was used to estimate hourly river flow from 1990 to 2024.",
    "The riverbed was surveyed in early 2024 using LiDAR, covering 2.5 km on each side of the bridge, together with river cross-sections. A HEC-RAS model was then built from 5 km upstream to 8.5 km downstream to calculate water levels, velocities and scour for the present condition and for three protection alternatives.",
    "River morphology around the bridge was also studied with Landsat and Sentinel-2 images, and land cover was classified with unsupervised machine learning to follow sediment erosion from before the 1991 eruption to the present.",
  ],
  methodologyImage: Workflow,
  methodologyCaption:
    "Workflow of the hydrological and hydraulic analysis. Figures on this page are from the project's Hydrological/Hydraulic Study, Final Report (June 2024); the scour chart is redrawn from its tables. Location map and LiDAR base maps: Google.",
  findings: [
    {
      heading: "A 100-year flood of about 460 m³/s",
      text: "With climate change included, the 100-year flood peak at the bridge is estimated at about 460 m³/s, compared with 140 m³/s for a 2-year flood. The estimate assumes that storm rainfall in September and October will be 23.8% higher by the middle of the century than in 1971–2000.",
      image: DesignFlood,
    },
    {
      heading: "The existing sheet piles would be overtopped",
      text: "Under present conditions, water in a 100-year flood would rise up to 2.91 m above the sheet piles and could go over the pile caps of the bridge piers. The flow is almost still behind the sheet piles (0.8 m/s at the bridge) but speeds up to about 9.6 m/s as it drops over them. The chart shows water levels along the river for flows from 2 to 600 m³/s, with the bridge in dark grey and the 100-year flood at 460 m³/s.",
      image: WaterLevelProfile,
    },
    {
      heading: "Flood levels at the bridge piers",
      text: "Across the bridge section, the water level would rise from 187.1 m in a 2-year flood to 188.4 m in a 100-year flood. The water would stay in the main channel, more than 35 m below the bridge deck.",
      image: WaterLevelSection,
    },
    {
      heading: "A closer look at the main channel",
      text: "The flood flow surrounds piers 7 and 8, the two large piers in the middle of the channel. Larger floods raise the water towards the top of their pile caps. These two piers also have the deepest scour, as shown below.",
      image: WaterLevelChannel,
    },
    {
      heading: "Three alternatives compared",
      text: "Each alternative combines bank protection with groundsills, which are low structures built across the river to hold the bed in place. The drawings show (a) the present condition and the alternatives with (b) four, (c) two and (d) three groundsills. In all three, the 100-year flood would be about 1.36 m deep at the bridge, with a velocity of 1.69 m/s. Velocity at the groundsills would be 2.18 m/s, except at the first groundsill of the three-groundsill option, where it would reach 5.45 m/s.",
      image: Alternatives,
    },
    {
      heading: "Riverbed protection cuts scour by about 40%",
      text: "Without protection, a 100-year flood could scour the riverbed by 20.5 m at piers 7 and 8, which stand in the main channel, and by 11.8 m at the other piers. Riverbed protection would reduce this to 12.2 m and 7.2 m. The result is the same for all three alternatives, because the groundsills are downstream and do not affect scour at the piers.",
      image: Scour,
    },
    {
      heading: "Recommendations",
      text: "The study recommended riverbed protection at the bridge section. Until the permanent structures are built, the existing sheet piles should be monitored and strengthened, because even a 2-year flood could flow over them, and the present river channel should be maintained.",
    },
  ],
  gallery: [BridgeUpstream, Location, Lidar],
};

export default function PasigPotreroBridge() {
  return <ProjectCardTemplate project={PROJECT} />;
}
