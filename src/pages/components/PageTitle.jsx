import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageTitle } from "../../utils/pageTitle";

// Keeps the tab title in sync when navigating between pages in the browser.
function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  return null;
}

export default PageTitle;
