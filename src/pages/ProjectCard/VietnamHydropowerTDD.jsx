import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_5.png";
import OverviewImage from "../../assets/research/field/field_2.png";

const PROJECT = {
  title:
    "Technical Due Diligence Services for the Vietnam Hydropower Project (Blue Dragon)",
  period: "Aug 2025 ~ Oct 2025",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Technical due diligence of existing hydropower assets in northern Vietnam to assess their technical, operational, and financial viability for investment.",
    "The study evaluated hydrological conditions, power generation performance, dam and hydropower facilities, operational risks, and long-term sustainability to support investment decision-making.",
  ],
  summary: [
    { label: "Country", value: "Vietnam" },
    { label: "Period", value: "Aug 2025 – Oct 2025" },
    { label: "Client", value: "Hokuriku Electric Power Company" },
    { label: "Project Type", value: "Technical Due Diligence" },
    { label: "Position", value: "Hydrologist / Climate Change Analyst" },
    { label: "Theme", value: "Hydropower & Climate Change" },
  ],
  activities: [
    "Rainfall & Discharge Analysis",
    "Climate Scenario Assessment (SSP2-4.5, SSP5-8.5)",
    "HEC-HMS Hydrological Modeling",
    "Technical Reporting",
  ],
  outputs: [
    "Hydrological Assessment of Four Plants",
    "2050s Climate Change Impact Analysis",
    "Due Diligence Report Sections",
  ],
  introduction: [
    "Run-of-river hydropower plants depend directly on river flow, so their long-term performance is sensitive to hydrological variability and climate change. Investors need a clear picture of both historical and future water availability.",
    "This due diligence covered four run-of-river hydropower projects located in Son La Province, northern Vietnam.",
  ],
  goalsIntro: "The hydrological and climate change assessment aimed to:",
  goals: [
    "Characterize historical rainfall and river discharge for each basin.",
    "Evaluate projected climate conditions for the 2050s.",
    "Simulate river flows under present and future climate.",
    "Provide evidence to support investment decisions.",
  ],
  methodology: [
    "Historical rainfall and river discharge data were analyzed for each hydropower project's river basin. Future climate for the 2050s was evaluated under mid and high greenhouse gas emission pathways (SSP2-4.5 and SSP5-8.5).",
    "Hydrological simulations were carried out with HEC-HMS for each target basin, and the results were compiled into technical reports and relevant sections of the detailed design report.",
  ],
};

export default function VietnamHydropowerTDD() {
  return <ProjectCardTemplate project={PROJECT} />;
}
