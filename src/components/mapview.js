import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import locations from "../data/locations";
import SimulatedCurrentLocation from "./SimulatedCurrentLocation";
import RoutingMachine from "./RoutingMachine";
import { useNavigate } from "react-router-dom";

/* ---------------- ICON SETUP ---------------- */

const emojiMap = {
  college: "🎓",
  parking: "🅿️",
  block: "🏢",
  hostel: "🏨",
  park: "🌳",
  sports: "🏅",
  food: "🍽️",
  entrance: "🚪",
  event: "🎭",
  temple: "🛕",
  library: "📚",
  atm: "🏧",
  search: "🔍",
  default: "📍"
};

const getIcon = (type) =>
  L.divIcon({
    html: `<div style="font-size: 24px;">${emojiMap[type] || emojiMap.default}</div>`,
    className: "",
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });

const getLabelIcon = (label) =>
  L.divIcon({
    html: `<div style="
      background:white;
      padding:2px 6px;
      border-radius:6px;
      font-size:12px;
      box-shadow:0 2px 6px rgba(0,0,0,0.2);
    ">${label}</div>`,
    className: "",
    iconSize: [100, 20],
    iconAnchor: [-10, -10],
  });

/* ---------------- MAP HELPERS ---------------- */

const ZoomWatcher = ({ setZoom }) => {
  const map = useMap();
  useEffect(() => {
    const onZoom = () => setZoom(map.getZoom());
    map.on("zoomend", onZoom);
    setZoom(map.getZoom());
    return () => map.off("zoomend", onZoom);
  }, [map, setZoom]);
  return null;
};

const FlyTo = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 19);
  }, [position, map]);
  return null;
};

/* ---------------- MAIN COMPONENT ---------------- */

function MapCampusView() {

  const navigate = useNavigate();

  const [zoom, setZoom] = useState(17);
  const [showDirections, setShowDirections] = useState(false);
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightPosition, setHighlightPosition] = useState(null);

  // NEW: mobile detection for responsive layout
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const center = [17.065, 81.8665];

  const fromCoord = locations.find((l) => l.label === fromLocation);
  const toCoord = locations.find((l) => l.label === toLocation);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    const match = locations.find(
      (loc) => loc.label.toLowerCase() === value.trim().toLowerCase()
    );

    if (match) setHighlightPosition([match.lat, match.lng]);
  };

  // Enhanced: live suggestions (top 6 matches)
  const filteredSuggestions =
    searchQuery.trim().length === 0
      ? []
      : locations
          .filter((l) =>
            l.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
          )
          .slice(0, 6);

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    },

   navbar:{background:"linear-gradient(135deg,#0f172a 0%,#1f2937 50%,#334155 100%)",color:"white",display:"flex",flexDirection:isMobile?"column":"row",alignItems:"center",justifyContent:isMobile?"center":"space-between",gap:isMobile?"8px":"0px",padding:isMobile?"10px":"0 16px",boxShadow:"0 8px 24px rgba(0,0,0,0.25)"},

    brand: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontWeight: 700,
      fontSize: isMobile ? "16px" : "18px",
      letterSpacing: "0.3px",
      cursor: "pointer"
    },

   searchWrapper:{position:"relative",display:"flex",alignItems:"center",gap:"8px",background:"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.25)",padding:"8px 12px",borderRadius:"9999px",width:isMobile?"100%":"340px"},

    searchIcon: { fontSize: isMobile ? "14px" : "16px", opacity: 0.9 },
    searchInput: {
      flex: 1,
      color: "white",
      background: "transparent",
      border: "none",
      outline: "none",
      fontSize: isMobile ? "13px" : "14px"
    },
    suggestionsPanel: {
      position: "absolute",
      top: isMobile ? "40px" : "44px",
      left: 0,
      right: 0,
      background: "rgba(17,24,39,0.95)",
      border: "1px solid rgba(255,255,255,0.18)",
      borderRadius: "12px",
      boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
      overflow: "hidden",
      zIndex: 1500
    },

    main: { flex: 1, display: "flex", position: "relative" },

    // Desktop: sidebar column; Mobile: floating grid overlay
    sidebar: isMobile
      ? {
          position: "absolute",
          top: "74px",
          left: "12px",
          right: "12px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          background: "rgba(255,255,255,0.96)",
          padding: "12px",
          borderRadius: "12px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.16)",
          zIndex: 1000
        }
      : {
          width: "200px",
          background: "white",
          padding: "15px",
          boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        },

    mapSection: { flex: 1 },

    floatingPanel: {
      position: "absolute",
      top: isMobile ? "140px" : "20px",
      left: isMobile ? "50%" : "220px",
      transform: isMobile ? "translateX(-50%)" : "none",
      background: "rgba(255,255,255,0.95)",
      padding: isMobile ? "12px" : "14px",
      borderRadius: "14px",
      boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
      border: "1px solid rgba(0,0,0,0.06)",
      zIndex: 1000
    }
  };

  return (
    <div style={styles.container}>
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div
          style={styles.brand}
          onClick={() => navigate("/")}
          role="button"
          title="Go to Home"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/");
          }}
        >
          <span>🗺️</span>
          <span>Map My Campus</span>
        </div>
        {/* Search */}
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search campus locations…"
            value={searchQuery}
            onChange={handleSearchChange}
            style={styles.searchInput}
          />
          {filteredSuggestions.length > 0 && (
            <div style={styles.suggestionsPanel}>
              {filteredSuggestions.map((s, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.suggestionItem,
                    background:
                      i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.04)"
                  }}
                  onClick={() => {
                    setSearchQuery(s.label);
                    setHighlightPosition([s.lat, s.lng]);
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>
                      {emojiMap[s.type] || emojiMap.default}
                    </span>
                    <span>{s.label}</span>
                  </div>
                  <span style={styles.suggestionBadge}>{s.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{display:"flex",justifyContent:"center",width:isMobile?"100%":"auto"}}>
          <button
            onClick={() => setShowDirections(!showDirections)}
            style={{
              background:
                "linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #4ade80 100%)",
              color: "white",
              border: "none",
              padding: isMobile ? "6px 12px" : "8px 14px",
              borderRadius: "9999px",
              cursor: "pointer",
              fontWeight: 600,
              boxShadow: "0 8px 20px rgba(16,185,129,0.3)"
            }}
          >
            📍 Directions
          </button>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div style={styles.main}>
        {/* SIDEBAR (auto-responsiveness) */}
        <div style={styles.sidebar}>
          <button onClick={() => navigate("/canteens")}>🍽 Canteens</button>
          <button onClick={() => navigate("/hostels")}>🏨 Hostels</button>
          <button onClick={() => navigate("/library")}>📚 Library</button>
          <button onClick={() => navigate("/temples")}>🛕 Temples</button>
          <button onClick={() => navigate("/events")}>🎭 Events</button>
        </div>

        {/* MAP */}
        <div style={styles.mapSection}>
          <MapContainer
            center={center}
            zoom={17}
            minZoom={16}
            maxZoom={19}
            style={{ height: "100%", width: "100%" }}
          >
            <ZoomWatcher setZoom={setZoom} />
            <SimulatedCurrentLocation />

            {fromCoord && toCoord && (
              <RoutingMachine from={fromCoord} to={toCoord} />
            )}

            <TileLayer url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png" />

            {highlightPosition && (
              <Marker position={highlightPosition} icon={getIcon("search")} />
            )}

            <FlyTo position={highlightPosition} />

            {zoom >= 17 &&
              locations.map((loc, index) => (
                <React.Fragment key={index}>
                  <Marker position={[loc.lat, loc.lng]} icon={getIcon(loc.type)}>
                    {/* Beautiful popup card */}
                    <Popup>
                      <div style={styles.popupCard}>
                        <div style={styles.popupHeader}>
                          <span style={{ fontSize: 20 }}>
                            {emojiMap[loc.type] || emojiMap.default}
                          </span>
                          <span>{loc.label}</span>
                        </div>
                        <div style={styles.popupBody}>
                          <span style={styles.typeBadge}>{loc.type}</span>
                          <div style={styles.popupActions}>
                            <button
                              style={{ ...styles.actionBtn, ...styles.fromBtn }}
                              onClick={() => setFromLocation(loc.label)}
                            >
                              Set From
                            </button>
                            <button
                              style={{ ...styles.actionBtn, ...styles.toBtn }}
                              onClick={() => setToLocation(loc.label)}
                            >
                              Set To
                            </button>
                            <button
                              style={{ ...styles.actionBtn, ...styles.zoomBtn }}
                              onClick={() => setHighlightPosition([loc.lat, loc.lng])}
                            >
                              Zoom
                            </button>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>

                  {/* Label marker (non-interactive) */}
                  <Marker
                    position={[loc.lat, loc.lng]}
                    icon={getLabelIcon(loc.label)}
                    interactive={false}
                  />
                </React.Fragment>
              ))}
          </MapContainer>
        </div>

        {/* FLOATING DIRECTION PANEL */}
        {showDirections && (
          <div style={styles.floatingPanel}>
            <select
              value={fromLocation}
              onChange={(e) => setFromLocation(e.target.value)}
            >
              <option value="">From</option>
              {locations.map((loc, i) => (
                <option key={i}>{loc.label}</option>
              ))}
            </select>

            <br />
            <br />

            <select
              value={toLocation}
              onChange={(e) => setToLocation(e.target.value)}
            >
              <option value="">To</option>
              {locations.map((loc, i) => (
                <option key={i}>{loc.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapCampusView;