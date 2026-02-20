import React from "react";
import { useNavigate } from "react-router-dom";
import "./EventsPage.css";

const events = [
  {
    name: "Medha – National Level Cultural Fest",
    date: "March 5–6, 2025",
    time: "10:00 AM - 10:00 PM",
    location: "Main Auditorium & Grounds",
    description:
      "Medha is GIET’s flagship national-level cultural fest featuring dance, music, drama, fashion shows, and celebrity performances.",
    image: "https://giet.ac.in/public/assets/images/medha-inner.jpg",
  },
  {
    name: "Medha & Maitri",
    date: "aprill 22–23, 2022",
    time: "10:00 AM - 10:00 PM",
    location: "Main Auditorium & Grounds",
    description:
      "Medha is GIET’s flagship national-level cultural fest featuring dance, music, drama, fashion shows, and celebrity performances.",
    image: "https://giet.ac.in/public/assets/images/event/event_2022/studentfesta_thumba.jpg",
  },
 
  {
    name: "Sports Day",
    date: "January 26, 2025",
    time: "7:00 AM - 6:00 PM",
    location: "College Stadium",
    description:
      "An energetic day filled with athletics, games, and team competitions to boost spirit and sportsmanship.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdxHpzzm75ci0nY94tXKV9mItvxz49KQSKZA&s",
  },
];

function EventsPage() {
   const navigate = useNavigate();
  return (
    <div className="events-page">
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/map")}>
        ⬅ Back to Map
      </button>
      <h1 className="events-title">🎉 Campus Events</h1>
      <div className="event-list">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            {event.image && (
              <img
                src={event.image}
                alt={event.name}
                className="event-image"
              />
            )}
            <h2>{event.name}</h2>
            <p>
              <strong>Date:</strong> {event.date}
            </p>
            <p>
              <strong>Time:</strong> {event.time}
            </p>
            <p>
              <strong>Location:</strong> {event.location}
            </p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventsPage;
