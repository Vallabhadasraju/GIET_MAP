import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { useMap } from "react-leaflet";
import "leaflet-routing-machine";

const getEmoji = (instruction) => {
  const text = instruction.toLowerCase();
  if (text.includes("left")) return "⬅️";
  if (text.includes("right")) return "➡️";
  if (text.includes("straight")) return "⬆️";
  if (text.includes("roundabout")) return "🔁";
  if (text.includes("turn")) return "↪️";
  if (text.includes("destination")) return "🏁";
  return "➡️";
};

function RoutingMachine({ from, to }) {
  const map = useMap();
  const routingControlRef = useRef(null);
  const [routeInfo, setRouteInfo] = useState(null);

  // Track live user position
  const [userPos, setUserPos] = useState(null);
  const watchIdRef = useRef(null);

  // Throttle announcements
  const [lastAnnouncement, setLastAnnouncement] = useState(null);

  // Helper: haversine distance in meters
  const haversineDistanceMeters = (lat1, lng1, lat2, lng2) => {
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371000; // meters
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Start live geolocation watching
  useEffect(() => {
    if (!navigator.geolocation) return;
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      (err) => console.error("Geolocation watch error", err),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
    return () => {
      if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
    };
  }, []);

  const speakDirections = (instructions) => {
    const utterance = new SpeechSynthesisUtterance(instructions.join(". "));
    utterance.lang = "en-US";
    utterance.rate = 1;
    speechSynthesis.cancel(); // Stop any ongoing speech
    speechSynthesis.speak(utterance);
  };

  // Announce proximity to destination while walking
  useEffect(() => {
    if (!userPos || !to) return;
    const dist = haversineDistanceMeters(userPos.lat, userPos.lng, to.lat, to.lng);

    // Arrived at 10m
    if (dist <= 10 && lastAnnouncement !== "arrived") {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("You have arrived at your destination.");
      u.lang = "en-US";
      speechSynthesis.speak(u);
      setLastAnnouncement("arrived");
      return;
    }

    // Speak when within 200m and distance changes by at least ~10m
    const rounded = Math.round(dist / 10) * 10;
    if (dist <= 200 && lastAnnouncement !== rounded && lastAnnouncement !== "arrived") {
      speechSynthesis.cancel();
      const phrase =
        dist <= 50
          ? `Only ${rounded} meters left to reach your destination.`
          : `You are ${rounded} meters from your destination.`;
      const u = new SpeechSynthesisUtterance(phrase);
      u.lang = "en-US";
      speechSynthesis.speak(u);
      setLastAnnouncement(rounded);
    }
  }, [userPos, to, lastAnnouncement]);

  useEffect(() => {
    if (!from || !to) {
      setRouteInfo(null);
      if (routingControlRef.current) {
        routingControlRef.current.setWaypoints([]);
      }
      return;
    }

    if (!routingControlRef.current) {
      const control = L.Routing.control({
        waypoints: [],
        lineOptions: { styles: [{ color: "blue", weight: 5 }] },
        router: L.Routing.osrmv1({
          serviceUrl: "https://router.project-osrm.org/route/v1",
        }),
        show: false,
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: true,
        createMarker: () => null,
      });

      routingControlRef.current = control;
      control.addTo(map);

      const container = control.getContainer();
      if (container) container.style.display = "none";

      control.on("routesfound", (e) => {
        const route = e.routes[0];
        const distance = (route.summary.totalDistance / 1000).toFixed(2);
        const time = Math.round(route.summary.totalTime / 60);
        const instructions = route.instructions.map((inst) => inst.text);

        setRouteInfo({ distance, time, instructions });
        speakDirections(instructions);
      });
    }

    routingControlRef.current.setWaypoints([
      L.latLng(from.lat, from.lng),
      L.latLng(to.lat, to.lng),
    ]);
  }, [from, to, map]);

  const currentDist =
    userPos && to
      ? Math.round(
          haversineDistanceMeters(userPos.lat, userPos.lng, to.lat, to.lng)
        )
      : null;

  return routeInfo ? (
    <div className="route-info-box">
      <h4>🧭 Route Info</h4>
      <ul>
        <li>🚶 Distance: {routeInfo.distance} km</li>
        <li>⏳ Time: {routeInfo.time} mins</li>
        {currentDist !== null && <li>📍 You are {currentDist} m from destination</li>}
      </ul>
      <h5>📌 Directions:</h5>
      <ol>
        {routeInfo.instructions.map((inst, idx) => (
          <li key={idx}>
            {getEmoji(inst)} {inst}
          </li>
        ))}
      </ol>
    </div>
  ) : null;
};

export default RoutingMachine;
