import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import watercolorCollege from "../assests/image.png"; 
// Replace this with the generated watercolor image file name

function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${watercolorCollege})` }}
    >
      <div className="overlay">
        <h1 className="title">MapMyCampus</h1>

        <p className="tagline">
          Discover every corner of GIET with clarity, simplicity,
          and a beautifully designed smart campus experience.
        </p>

        <div className="buttons">
          <button onClick={() => navigate("/map")}>
            Enter Campus Map
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;