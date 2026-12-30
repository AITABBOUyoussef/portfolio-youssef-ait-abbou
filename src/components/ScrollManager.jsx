import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { getRouteMeta } from "../utils/seo.js";

// React Router ne gère pas le défilement : sans cela, une nouvelle page
// s'ouvre à la position de la précédente et les liens "/#section" sont ignorés.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const { title, description, url } = getRouteMeta(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
  }, [pathname]);

  useEffect(() => {
    // retour/avance : le navigateur restaure lui-même la position
    if (navigationType === "POP" && key !== "default") return;

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [key]);

  return null;
}

export default ScrollManager;
