import React from "react";
import { useNavigate } from "react-router-dom";
import "./HostelsPage.css";

const hostels = [
  {
    name: "Girls Hostel",
    gender: "Girls",
    timings: "6:00 AM - 6:00 PM",
    messTimings: "Breakfast: 7:30 AM - 9:00 AM | Lunch: 12:30 PM - 2:00 PM | Dinner: 7:00 PM - 8:30 PM",
    rules: [
      "Biometric check-in after 8 PM is mandatory.",
      "Visitors only allowed in the reception area until 6 PM.",
      "Late-night outing requires warden approval.",
    ],
    facilities: ["Wi-Fi", "Mess", "Water Purifier", "Study Room", "Security"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHKE7BH-ybBt9aMtVja2JhwoTT3dqpknAytg&s",
  },
  {
    name: "Boys Hostel",
    gender: "Boys",
    timings: "6:00 AM - 8:00 PM",
    messTimings: "Breakfast: 7:00 AM - 9:00 AM | Lunch: 12:00 PM - 1:30 PM | Dinner: 7:00 PM - 8:30 PM",
    rules: [
      "Entry restricted after 9 PM without permission.",
      "Visitors allowed only till 7 PM.",
      "Room inspections every Sunday evening.",
    ],
    facilities: ["Wi-Fi", "Mess", "Recreation Room", "Reading Area"],
    image:
      "https://www.gietbbsr.edu.in/public/uploads/file-72.jpg",
  },
  {
    name: "International Hostel",
    gender: "Co-ed",
    timings: "24x7 Access (Biometric)",
    messTimings: "Breakfast: 8:00 AM - 9:30 AM | Lunch: 1:00 PM - 2:30 PM | Dinner: 7:30 PM - 9:00 PM",
    rules: [
      "Separate wings for male and female residents.",
      "Visitors with prior appointment only.",
      "Quiet hours after 10 PM enforced.",
    ],
    facilities: [
      "Central AC",
      "Wi-Fi",
      "International Cuisine Mess",
      "Cultural Lounge",
    ],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHcqbVEGOYyfG-kQghboNFeiKXJP0gflqnqg&s",
  },
];


function HostelsPage() {
  const navigate = useNavigate();
  
  return (
    <div
      className="hostels-page"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/map")}>
        ⬅ Back to Map
      </button>
      <h1 className="hostels-title" style={{ textAlign: "center" }}>
        🏨 Campus Hostels
      </h1>
      <div className="hostel-cards" style={{ justifyContent: "center" }}>
        {hostels.map((hostel, index) => (
          <div key={index} className="hostel-card">
            <img src={hostel.image} alt={hostel.name} className="hostel-image" />
            <h3>{hostel.name}</h3>
            <p><strong>Gender:</strong> {hostel.gender}</p>
            <p className="timings"><strong>Timings:</strong> ⏰ {hostel.timings}</p>
            <p><strong>Facilities:</strong> {hostel.facilities.join(", ")}</p>
            <div>
              <strong>Rules:</strong>
              <ul className="rules-list">
                {hostel.rules.map((rule, i) => (
                  <li key={i}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HostelsPage;
