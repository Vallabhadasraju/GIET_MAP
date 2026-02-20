import React from "react";
import { useNavigate } from "react-router-dom";
import "./CanteensPage.css"; // Import the CSS file

const canteens = [
  {
    name: "CFC (Central Food Court)",
    description:
      "The largest food center on campus, CFC serves a wide variety of meals including North & South Indian cuisines, Chinese, snacks. Popular among students and staff from all blocks due to its spacious dining and multiple stalls.",
    rating: 4.3,
    timings: "9:00 AM - 6:00 PM",
    lat: 17.48601,
    lng: 82.56124,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPy5D6qKv77_3Cfc7HGdbNBtMi1ohjIdIo_g&s",
  },
  {
    name: "FC (Food Court)",
    description:
      "A smaller yet busy food court serving budget-friendly South Indian meals, quick bites, and refreshing beverages. Located centrally and mostly frequented by nearby hostel students.",
    rating: 4.2,
    timings: "12:00 PM - 6:00 PM",
    lat: 17.48735,
    lng: 82.56014,
    image:
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep1QNPGAp0f4CxDuau5KDvsqBZvERVr1WOKkLvOtnfww9kCqRcgpF02iG425laXaDvBEvuQR_8Ily26i9lWoHWx1MVN7rGHNSaj4JPerm5qtGyysAwZyMwes5sEQmksKF6eeyA6=s1360-w1360-h1020-rw",
  },
  {
    name: "Yumpies",
    description:
      "A lively snack corner popular among students for its quick service and wide variety of tasty treats. From noodles, French fries, ice creams, and coffee, soft drinks — it’s the go-to spot to relax and hang out with friends, especially in the evenings.",
    rating: 4.5,
    timings: "12:00 AM - 6:00 PM",
    image:
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqrXXZbUM7nqENPzczi0GYKicLrEBAh63iFiSDyDXMOVbmNx3iYxpYB2vPSuL-vnXIyTDG531-ms66araYOnFDtPqXBDhDk2WcZzVaKryImPQjTEtMuuJLo2GZsDlwr7hY1-mt5aw=s1360-w1360-h1020-rw",
  },
];

function CanteensPage() {
  const navigate = useNavigate();

  return (
    <div
      className="canteens-page"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/map")}>
        ⬅ Back to Map
      </button>

      {/* Title */}
      <h1 className="canteens-title" style={{ textAlign: "center" }}>
        🍽️ Campus Canteens
      </h1>

      {/* Cards */}
      <div className="canteen-cards" style={{ justifyContent: "center" }}>
        {canteens.map((canteen, index) => (
          <div key={index} className="canteen-card">
            <img src={canteen.image} alt={canteen.name} />
            <h3>{canteen.name}</h3>
            <p className="canteen-description">{canteen.description}</p>
            <p>
              <strong>Rating:</strong> ⭐ {canteen.rating}
            </p>
            <p>
              <strong>Timings:</strong> ⏰ {canteen.timings}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CanteensPage;
