import { getPageTitle } from "../../utils/pageTitle";

// Tab title baked into each prerendered page.
export default (pageContext) => getPageTitle(pageContext.urlPathname);
