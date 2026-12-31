import { PROJECTS } from "./projects";

// Projects shown on the Home page, in display order.
// Title and image come from projects.js; the text here is a short version that fits the card.
const FEATURED = [
  {
    slug: "sihanoukville-flood-hazard",
    category: "Urban Flooding",
    description:
      "How urban growth and climate change affect flooding in one of Cambodia's fastest-changing cities.",
  },
  {
    slug: "cambodia-rural-road-connectivity",
    category: "Flood & Drainage",
    description:
      "Flood and drainage analysis for 38 rural roads around the Tonle Sap Lake.",
  },
  {
    slug: "kankai-river-morphology",
    category: "Hydrology & River Morphology",
    description:
      "Flood modeling, soil erosion and river change in a 1,165 km² basin in eastern Nepal.",
  },
  {
    slug: "pasig-potrero-bridge",
    category: "River Engineering",
    description:
      "Flood and scour analysis to protect an expressway bridge in the Philippines.",
  },
  {
    slug: "sarawak-cascade-hydropower",
    category: "Hydropower",
    description:
      "GIS-based screening of run-of-river hydropower sites in the Balui River Basin, Malaysia.",
  },
  {
    slug: "river-channel-machine-learning",
    category: "Remote Sensing & AI",
    description:
      "Automatic mapping of river vegetation in Japan from four-season satellite images.",
  },
];

export const FEATURED_PROJECTS = FEATURED.map((item) => {
  const project = PROJECTS.find(({ slug }) => slug === item.slug);
  if (!project) throw new Error(`Unknown featured project: ${item.slug}`);
  return { ...item, title: project.title, image: project.image };
});
