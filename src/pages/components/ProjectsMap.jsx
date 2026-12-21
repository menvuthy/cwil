import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import "./ProjectsMap.css";

// Marker position for each country in projects.js (near the country's centre,
// nudged where neighbours would overlap: Vietnam sits north of Cambodia, and
// Malaysia is placed on Borneo).
// A project in a country missing from this list is not shown on the map.
const COUNTRY_COORDS = {
  Nepal: [28.39, 84.12],
  Bangladesh: [23.68, 90.36],
  Maldives: [3.2, 73.22],
  Cambodia: [12.2, 104.9],
  Vietnam: [17.8, 106.2],
  Philippines: [12.88, 121.77],
  Malaysia: [3.6, 109.5],
  Indonesia: [-2.5, 118.0],
  Japan: [36.2, 138.25],
  Madagascar: [-18.77, 46.87],
};

const COUNTRY_ZOOM = 5;

// Esri "World Light Gray Canvas": a quiet basemap (no API key) that keeps the
// teal markers in focus. The reference layer adds country and place labels.
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";
const BASE_URL = `${ESRI}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`;
const LABELS_URL = `${ESRI}/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}`;
const TILE_ATTRIBUTION =
  "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors";

function markerSize(count) {
  return Math.min(28 + count * 4, 44);
}

function markerIcon(L, count, active) {
  const size = markerSize(count);
  const classes = ["pmap-marker"];
  if (active) classes.push("is-active");
  if (count === 0) classes.push("is-empty");

  return L.divIcon({
    className: "pmap-marker-wrap",
    html: `<span class="${classes.join(" ")}" style="width:${size}px;height:${size}px">${count}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -size / 2],
  });
}

/**
 * Interactive project map (Leaflet). Leaflet needs `window`, so it is loaded
 * in the browser only; the prerendered HTML contains just the empty frame.
 *
 * counts:          { [country]: number of projects } for the current year/search filters
 * activeCountry:   selected country, or "All"
 * onSelectCountry: called with a country name when its marker is clicked
 * viewKey:         bump to re-centre on activeCountry even if it hasn't changed
 *                  (e.g. "Show All" after the visitor has panned away)
 */
export default function ProjectsMap({
  counts,
  activeCountry,
  onSelectCountry,
  viewKey = 0,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const leafletRef = useRef(null);
  const markersRef = useRef({});
  // Latest props, read by Leaflet callbacks that outlive a render.
  const propsRef = useRef({ counts, activeCountry, onSelectCountry });
  propsRef.current = { counts, activeCountry, onSelectCountry };

  // Create the map once.
  useEffect(() => {
    let cancelled = false;

    import("leaflet").then((module) => {
      if (cancelled || !containerRef.current) return;
      const L = module.default ?? module;
      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        scrollWheelZoom: false, // don't hijack page scrolling
        zoomSnap: 0.25,
        minZoom: 2,
        maxZoom: 12,
        worldCopyJump: true,
      });

      L.tileLayer(BASE_URL, {
        attribution: TILE_ATTRIBUTION,
        maxZoom: 16,
      }).addTo(map);
      L.tileLayer(LABELS_URL, { maxZoom: 16 }).addTo(map);

      // Allow wheel zoom only after the visitor clicks into the map.
      map.on("click", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());

      // "Home" button under the zoom buttons: back to the starting view.
      const HomeControl = L.Control.extend({
        options: { position: "topleft" },
        onAdd() {
          const bar = L.DomUtil.create("div", "leaflet-bar pmap-home");
          const button = L.DomUtil.create("a", "", bar);
          button.href = "#";
          button.setAttribute("role", "button");
          button.title = "Back to all project locations";
          button.setAttribute("aria-label", button.title);
          button.innerHTML =
            '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3z"/></svg>';
          L.DomEvent.disableClickPropagation(bar);
          L.DomEvent.on(button, "click", (event) => {
            L.DomEvent.preventDefault(event);
            map.flyToBounds(allBounds(L), { padding: [40, 40], duration: 1.1 });
          });
          return bar;
        },
      });
      new HomeControl().addTo(map);

      mapRef.current = map;
      const coords = COUNTRY_COORDS[propsRef.current.activeCountry];
      if (coords) map.setView(coords, COUNTRY_ZOOM);
      else map.fitBounds(allBounds(L), { padding: [40, 40] });
      syncMarkers();
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Keep markers in step with the counts and the selection.
  useEffect(() => {
    syncMarkers();
  }, [counts, activeCountry]);

  // Fly to the selected country, or back out to all projects.
  useEffect(() => {
    focusCountry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCountry, viewKey]);

  function allBounds(L) {
    return L.latLngBounds(Object.values(COUNTRY_COORDS));
  }

  function focusCountry() {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;

    const coords = COUNTRY_COORDS[propsRef.current.activeCountry];
    if (coords) {
      map.flyTo(coords, COUNTRY_ZOOM, { duration: 1.1 });
    } else {
      map.flyToBounds(allBounds(L), { padding: [40, 40], duration: 1.1 });
    }
  }

  function syncMarkers() {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;
    const { counts, activeCountry } = propsRef.current;

    Object.entries(COUNTRY_COORDS).forEach(([country, coords]) => {
      const count = counts[country] ?? 0;
      const active = activeCountry === country;
      const label = `<strong>${country}</strong><span>${count} project${
        count === 1 ? "" : "s"
      }</span>`;

      let marker = markersRef.current[country];
      if (!marker) {
        marker = L.marker(coords, {
          keyboard: true,
          title: country,
          riseOnHover: true,
        })
          .bindTooltip(label, {
            direction: "top",
            offset: [0, -4],
            className: "pmap-tooltip",
          })
          .on("click", () => propsRef.current.onSelectCountry(country))
          .addTo(map);
        markersRef.current[country] = marker;
      } else {
        marker.setTooltipContent(label);
      }

      marker.setIcon(markerIcon(L, count, active));
      marker.setZIndexOffset(active ? 1000 : 0);
    });
  }

  return (
    <div className="pmap">
      <div ref={containerRef} className="pmap-canvas" />
      <p className="pmap-hint">
        Click a marker to filter projects · Click the map, then scroll to zoom
      </p>
    </div>
  );
}
