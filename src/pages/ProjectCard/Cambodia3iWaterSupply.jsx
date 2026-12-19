import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_9.png";
import OverviewImage from "../../assets/research/field/field_9.png";

const PROJECT = {
  title: "Investing in Infrastructure (3i) Program, Cambodia",
  period: "Oct 2016 ~ Sep 2018",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Investing in Infrastructure (3i) is an innovative approach in the infrastructure sector, funded by the Australian Government (DFAT) and implemented by Palladium.",
    "The program works with the private sector to help companies connect households and businesses to utilities and other services, supporting infrastructure investment in the electricity and water sectors.",
  ],
  summary: [
    { label: "Country", value: "Cambodia" },
    { label: "Period", value: "Oct 2016 – Sep 2018" },
    { label: "Client", value: "DFAT – Australia" },
    { label: "Project Type", value: "International Development Program" },
    { label: "Position", value: "Water Supply Engineer / GIS" },
    { label: "Theme", value: "Water Supply" },
  ],
  activities: [
    "Water Source Analysis with Satellite Imagery",
    "Water Supply System Design",
    "Construction Monitoring",
    "Feasibility Study Support",
  ],
  outputs: [
    "Water System Maps & Designs",
    "Technical Calculations",
    "Investment Standards for Water Infrastructure",
  ],
  introduction: [
    "Many rural communities in Cambodia still lack access to piped water. Private water operators can expand services, but they often need technical support and co-investment to make new systems viable.",
    "The 3i program supported commune-based water supply projects to connect more households to safe, reliable water.",
  ],
  goalsIntro: "The engineering role aimed to:",
  goals: [
    "Identify reliable water sources and reservoir locations.",
    "Design technically sound water supply systems.",
    "Ensure compliance of partner projects during and after construction.",
    "Strengthen standards for investment in water infrastructure.",
  ],
  methodology: [
    "Water source availability and reservoir locations were analyzed using satellite images, and the designed plans and water systems were mapped in GIS. Waterworks were designed with technical calculations for pipe systems, water treatment plants, pumps, and water storage.",
    "Compliance with partnership agreements in water and electricity projects was monitored during and after construction, and technical advice was provided to water supply operators preparing feasibility studies.",
  ],
};

export default function Cambodia3iWaterSupply() {
  return <ProjectCardTemplate project={PROJECT} />;
}
