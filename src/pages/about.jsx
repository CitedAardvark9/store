// src/pages/About.jsx
import "./About.css";

function About() {
  // Some fun demo data
  const funnyPlaces = [
    "Barton in the Beans",
    "Upper Slaughter",
    "Great Snoring",
    "Dull (paired with Boring, Oregon)",
    "Scratchy Bottom",
    "Wigglesworth",
  ];

  // Choose a random funny UK location
  const randomPlace =
    funnyPlaces[Math.floor(Math.random() * funnyPlaces.length)];

  // Fake store open/closed toggle
  const isOpen = Math.random() > 0.5; // 50/50 chance

  return (
    <div className="about-container">
      <h1>About Us</h1>

      {/* Ternary #1 — fake open/closed status */}
      <p className="status">
        Status:{" "}
        {isOpen ? (
          <span className="open">🟢 We’re open!</span>
        ) : (
          <span className="closed">🔴 Closed for tea break</span>
        )}
      </p>

      <p>
        Welcome to our online store! We specialize in learning React, drinking
        tea, and pretending we’re based in a respectable UK village.
      </p>

      {/* Ternary #2 — random funny place */}
      <p>
        Our official HQ is proudly located in{" "}
        <strong>{randomPlace}</strong>, UK.
      </p>

      {/* Ternary #3 — random image */}
      <img
        width={400}
        src={
          isOpen
            ? "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1000&auto=format&fit=crop"
            : "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?q=80&w=1000&auto=format&fit=crop"
        }
        alt="About page banner"
        className="about-img"
      />
    </div>
  );
}

export default About;
