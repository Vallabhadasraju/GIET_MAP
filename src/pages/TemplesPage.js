import React from "react";
import { useNavigate } from "react-router-dom";
import "./TemplesPage.css";

const temples = [
  {
    name: "Saraswati devi temple",
    location: "Near Adimstration block ",
    timings:"all time",
    description:
      "A peaceful and spiritual place where students and staff begin their day with prayers and meditation.",
    image:
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqJyF-R50CneU10x7QufGrxerSXGLjlWOUUk1eidYxrZOyPyrRzTeh8rsG7d7njzPOlYVvFYLKwM6RopDb-DfYxKLaN4MHCKiR4lCoTqQoHqrQ2q4K-7tIV2_UJyHVYCxAYVv5wNg=s1360-w1360-h1020-rw",
  },
  {
    name: "Sai Baba Temple",
    location: "Behind Boys Hostels",
    timings: "6:30 AM –10.00AM",
    description:
      "A serene spot to find calm and offer prayers. Regular bhajans and special poojas are held during festivals.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZYlFdGbb7GNmHWy4P3kVGBIL31iK97Ii2aQ&s",
  },
];

function TemplesPage() {
  const navigate = useNavigate();
  return (
    <div
      className="temples-page"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/map")}>
        ⬅ Back to Map
      </button>
      <h1 className="temples-title" style={{ textAlign: "center" }}>
        🛕 Campus Temples
      </h1>
      <div className="temple-list" style={{ justifyContent: "center" }}>
        {temples.map((temple, index) => (
          <div className="temple-card" key={index}>
            <img src={temple.image} alt={temple.name} className="temple-image" />
            <h2>{temple.name}</h2>
            <p><strong>Location:</strong> {temple.location}</p>
            <p><strong>Timings:</strong> {temple.timings}</p>
            <p>{temple.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplesPage;
