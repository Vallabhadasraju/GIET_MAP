import React from "react";
import { useNavigate } from "react-router-dom";
import "./LibraryPage.css";

const library = {
  name: "Central Library",
  timings: "8:00 AM - 10:00 PM (Monday to Saturday)",
  rules: [
    "Maintain silence inside the library.",
    "Mobile phones must be on silent mode.",
    "Books must be returned within the due date.",
    "Eating and drinking are not allowed.",
    "Use of personal laptops is permitted only in the designated area."
  ],
  sections: [
    "Reference Section",
    "Lending Section",
    "Digital Library",
    "Magazines & Journals",
    "Reading Hall",
    "New Arrivals"
  ],
  facilities: [
    "Wi-Fi Access",
    "Computer Systems",
    "Online Catalogue (OPAC)",
    "Photocopy & Print Service",
    "Study Tables",
    "Air-Conditioned Reading Area"
  ],
  image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerzWnGkMsHJYPNtYani7Ankd-NoxSOXGsfLu4LmOhfvSC5nKKfB-Q0jhoTNFqZaem-KnMrBakoYiWSZ_B9pmR2peEFoHKMCEZVnF0m7GhRiBe0X38jHgxj4yGmMvZyXhgf8kM5Z=s1360-w1360-h1020-rw"
};

function LibraryPage() {
  const navigate = useNavigate();
  
  return (
    <div
      className="library-page"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/map")}>
        ⬅ Back to Map
      </button>
      <h1 className="library-title" style={{ textAlign: "center" }}>
        📚 {library.name}
      </h1>
      {/* Keep content as-is */}
      {/* Image and sections will stay centered because the container is centered */}
      <img className="library-image" src={library.image} alt="Library" />

      <p className="library-timings"><strong>🕒 Timings:</strong> {library.timings}</p>

      <div className="library-section">
        <h2>📖 Sections</h2>
        <ul>
          {library.sections.map((section, index) => (
            <li key={index}>{section}</li>
          ))}
        </ul>
      </div>

      <div className="library-section">
        <h2>🛠️ Facilities</h2>
        <ul>
          {library.facilities.map((facility, index) => (
            <li key={index}>{facility}</li>
          ))}
        </ul>
      </div>

      <div className="library-section">
        <h2>📌 Rules</h2>
        <ul>
          {library.rules.map((rule, index) => (
            <li key={index}>{rule}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default LibraryPage;
