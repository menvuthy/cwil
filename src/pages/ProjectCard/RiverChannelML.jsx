import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/research/field/field_7.png";
import OverviewImage from "../../assets/research/field/field_3.png";

const PROJECT = {
  title:
    "Automatic Interpretation Technology for Classification of Inland River Channels by Machine Learning Using Satellite Image Data",
  period: "Apr 2022 ~ Apr 2023",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Development of automated river channel interpretation technology using machine learning and satellite imagery.",
    "The technology improves the monitoring of river morphology, channel changes, erosion processes, and flood risks, supporting disaster risk reduction and sustainable river management.",
  ],
  summary: [
    { label: "Country", value: "Japan" },
    { label: "Period", value: "Apr 2022 – Apr 2023" },
    { label: "Client", value: "Government of Japan" },
    { label: "Project Type", value: "Research & Development" },
    { label: "Position", value: "Satellite Image Analyst" },
    { label: "Theme", value: "Remote Sensing & AI" },
  ],
  activities: [
    "Supervised Machine Learning",
    "River Channel Vegetation Classification",
    "Remote Sensing Analysis",
    "Technical Training",
  ],
  outputs: [
    "Automated Classification Models",
    "River Channel Land Cover Maps",
    "Training for Technical Teams",
  ],
  introduction: [
    "Vegetation growing within river channels reduces flow capacity and raises flood risk, so river managers need to monitor it regularly. Traditional interpretation of aerial photos is labor-intensive.",
    "Machine learning applied to satellite imagery can automate this interpretation and allow more frequent, consistent monitoring of river channels.",
  ],
  goalsIntro: "The project aimed to:",
  goals: [
    "Automatically classify land cover and vegetation in river channels.",
    "Apply AI and remote sensing to river monitoring and management.",
    "Transfer machine learning and geospatial skills to technical teams.",
  ],
  methodology: [
    "Supervised machine learning models were developed to classify river channel vegetation automatically from satellite imagery, and applied to support river monitoring and management activities.",
    "The work was presented at the 31st Koei Forum (2023), and technical transfer and training on machine learning and geospatial analysis were provided to team members.",
  ],
};

export default function RiverChannelML() {
  return <ProjectCardTemplate project={PROJECT} />;
}
