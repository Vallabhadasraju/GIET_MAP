import React, { useEffect, useState } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// ✅ Custom blue dot or icon for current location
const currentLocationIcon = L.icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/blue-dot.png"
, // Change this to your new icon path
  iconSize: [20, 20],                 // Adjust size if needed
  iconAnchor: [10, 10],               // Center the icon
  popupAnchor: [0, -10],
});

const RealCurrentLocation = () => {
  const map = useMap();
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    // Switch to continuous tracking so the marker moves while you walk
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const newPos = { lat: latitude, lng: longitude };
        setPosition(newPos);

        // Keep the user centered as they move
        if (map && map.getContainer() && map.getPane()) {
          map.setView(newPos, 18, { animate: true });
        }
      },
      (err) => {
        console.error("Error watching location", err);
        alert("Unable to track your location.");
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [map]);

  return position ? (
    <Marker position={position} icon={currentLocationIcon}>
      <Popup>You are here</Popup>
    </Marker>
  ) : null;
};

export default RealCurrentLocation;
