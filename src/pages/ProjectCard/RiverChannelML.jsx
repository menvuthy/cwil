import ProjectCardTemplate from "./ProjectCardTemplate";

import Hero from "../../assets/project/river-channel/hero.jpg";
import OverviewImage from "../../assets/project/river-channel/river-c-results.jpg";
import Workflow from "../../assets/project/river-channel/workflow.jpg";
import AccuracyByClass from "../../assets/project/river-channel/accuracy-by-class.png";
import Seasons from "../../assets/project/river-channel/seasons.png";
import VegetationHeight from "../../assets/project/river-channel/vegetation-height.png";

const PROJECT = {
  title:
    "Automatic Classification of Land Cover in River Channels by Machine Learning Using Satellite Image Data",
  period: "Apr 2022 ~ Apr 2023",
  heroImage: Hero,
  overviewImage: OverviewImage,
  overview: [
    "Trees and other vegetation in a river channel can slow floodwater and reduce the flow the river can safely carry. In Japan, nationally managed rivers are surveyed in detail only about once every five years, and many prefectural rivers have little or no survey data.",
    "This research developed a method that maps land cover in river channels automatically from satellite images. Tested against official survey data on two rivers, it classified 86.6% and 90.5% of the test data correctly, offering a lower-cost way to monitor rivers more often.",
  ],
  summary: [
    { label: "Country", value: "Japan" },
    { label: "Period", value: "Apr 2022 – Apr 2023" },
    { label: "Commissioned by", value: "NILIM, Japan (part of the research)" },
    { label: "Joint Research", value: "JAXA (part of the research)" },
    { label: "Project Type", value: "Research & Development" },
    { label: "Position", value: "Satellite Image Analyst" },
    { label: "Theme", value: "Remote Sensing & AI" },
    { label: "Published", value: "Koei Forum No. 31, June 2023" },
  ],
  activities: [
    "Multi-season Satellite Image Analysis",
    "Random Forest Classification",
    "Accuracy Assessment with River Survey Data",
    "Vegetation Height Analysis (DSM and DTM)",
    "Technical Training",
  ],
  outputs: [
    "Automatic Land Cover Classification Method",
    "River Channel Land Cover Maps (7 classes)",
    "Accuracy Results for Two Rivers",
    "Technical Paper",
  ],
  introduction: [
    "Heavy rain causes river disasters across Japan almost every year. Vegetation in the channel has benefits for ecosystems, landscape and flood protection, but it can also block flow, speed up water next to levees, trap sediment and become driftwood. River managers therefore need to know where trees are growing before they can plan cutting and maintenance.",
    "The National Census on River Environment provides this information for nationally managed rivers, but it relies on aerial photo interpretation and field checks. Satellite images cover wide areas at low cost and can be collected far more often, which makes them well suited to regular monitoring.",
  ],
  goalsIntro: "The research aimed to:",
  goals: [
    "Classify land cover in river channels automatically from satellite images.",
    "Test the method on several rivers, including one with no earlier vegetation survey.",
    "Improve accuracy by using images from four seasons and vegetation height data.",
    "Support flow capacity assessment and vegetation management with more frequent, lower-cost information.",
  ],
  methodology: [
    "Planet Dove satellite images with a resolution of about 3 m were collected for spring, summer, autumn and winter. Seven features were calculated for each season: red, green, blue and near-infrared values, plus vegetation (NDVI), water (NDWI) and bare soil (BSI) indices. This gave 28 features for each image pixel.",
    "The 28 groups used in the national river survey were merged into seven classes: grass, low trees, tall trees, bamboo, other vegetation, bare ground and water. A Random Forest model with 150 decision trees was trained on 75% of the data and tested on the remaining 25%.",
    "The method was tested on two nationally managed rivers, River A in the Chugoku region and River B in the Chubu region. The trained models were then applied to River C, a prefectural river in Kyushu with no earlier vegetation survey.",
  ],
  methodologyImage: Workflow,
  methodologyCaption:
    "Classification workflow. The banner and the four seasonal images show the Tone River, Japan, as an illustration (contains modified Copernicus Sentinel data 2020). The main image above is Figure 4 of the Koei Forum paper, with labels translated into English.",
  findings: [
    {
      heading: "Reliable results on two rivers",
      text: "Overall accuracy was 90.5% on River A and 86.6% on River B. Water and grass were identified correctly at least 90% of the time on both rivers. Trees and bare ground were harder. On River B, 24% of tall-tree areas were classified as grass, because image colours alone do not show plant height.",
      image: AccuracyByClass,
    },
    {
      heading: "Four seasons are better than one",
      text: "On River B, a single summer or winter image gave about 74–75% accuracy. Combining summer and winter raised it to 81.9%, and using all four seasons raised it to 86.6%. Bamboo improved from 39% with a summer image to 76% with four seasons, probably because it stays green all year.",
      image: Seasons,
    },
    {
      heading: "Height data helps find tall trees",
      text: "Adding vegetation height, estimated from the difference between surface and terrain elevation models, raised overall accuracy on River B to 89.0%. Using a 4 m threshold to separate low and tall trees in the training data then raised tall-tree accuracy from 68% to 94%. This matters because mistaking tall trees for low ones can make a river's flow capacity look greater than it is.",
      image: VegetationHeight,
    },
    {
      heading: "Useful where no survey exists",
      text: "The main image at the top of this page shows the results for River C. All three versions of the model separated water, bare ground and vegetation well when compared with aerial photos and site conditions. The versions trained with River A data also picked out trees in a riverside park (red circles). Accuracy could not be measured because no survey data exist. The maps could help managers screen long river sections and choose where to carry out field checks.",
    },
    {
      heading: "Next steps",
      text: "The method has been tested on only three rivers so far. Further work should cover more rivers, improve the quality of the training data and compare results over time. Reference: Moriya, H., Nomi, S., Kageyama, K., Nomaguchi, Y. and Men, V. (2023), Koei Forum No. 31 (in Japanese).",
    },
  ],
};

export default function RiverChannelML() {
  return <ProjectCardTemplate project={PROJECT} />;
}
