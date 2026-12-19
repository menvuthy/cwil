// Browser-tab titles, formatted "CWIL | <Page>".
// Used by catch-all/+title.js (prerendered HTML) and PageTitle.jsx (client-side navigation).
import { PROJECTS } from "../pages/data/projects";
import { NEWS } from "../pages/data/articles";
import { RESEARCH_FIELDS } from "../pages/data/researchFields";

const SITE = "CWIL";

const STATIC_TITLES = {
  "/": "Cambodia Water Intelligence Lab",
  "/about": "About",
  "/research": "Research",
  "/projects": "Projects",
  "/news": "News",
  "/contact": "Contact",
};

export function formatTitle(page) {
  return page ? `${SITE} | ${page}` : SITE;
}

export function getPageTitle(pathname = "/") {
  const path = pathname.replace(/\/+$/, "") || "/";
  const lower = path.toLowerCase();

  if (STATIC_TITLES[lower]) return formatTitle(STATIC_TITLES[lower]);

  const [, section, slug] = path.split("/");
  const sectionLower = section?.toLowerCase();

  if (slug) {
    const source =
      sectionLower === "research"
        ? RESEARCH_FIELDS
        : sectionLower === "projects"
          ? PROJECTS
          : sectionLower === "news"
            ? NEWS
            : null;
    const item = source?.find((entry) => entry.slug === slug);
    if (item) return formatTitle(item.title);
  }

  return formatTitle(STATIC_TITLES[`/${sectionLower}`]);
}
