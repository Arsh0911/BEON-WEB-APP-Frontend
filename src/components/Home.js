import React, { useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import './Home.css';

const Home = () => {
  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoiYXJzaGF1Z3V0c3lhIiwiYSI6ImNtZTAwdWY5OTAwcXcyaXE2cXB6MW4xbjIifQ.rKFV8Qh_bPQgBWmVA0wm3Q';

    const map = new mapboxgl.Map({
      container: 'map-background',
      style: 'mapbox://styles/mapbox/dark-v10',
      center: [77.209, 28.6139],
      zoom: 11,
      interactive: true
    });

    return () => map.remove();
  }, []);

  return (
    <div className="home-container">
      {/* 🔵 Left side map */}
      <div id="map-background" className="map-container" />

      {/* 🔵 Right side content */}
      <div className="content-container">
        <div className="redes">
          {/* Social Icons here */}
          {/* ... same as before ... */}
        </div>

        <div className="overlay">
          <div className="content">
            <h1>Imagine moving to a new city.</h1>
            <p>
              New streets, new people – but no familiar faces.<br />
              You're shy, busy, or simply tired of trying to fit in.<br />
              <strong>Beon</strong> helps you discover and connect with real people around you – instantly, safely, and comfortably.
            </p>
            <div className="cta-buttons">
              <button className="btn-primary">Get Started</button>
              <button className="btn-outline">BeOn The Map Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
