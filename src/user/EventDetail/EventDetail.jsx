import React from 'react';
import './EventDetails.css';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const EventDetails = () => {
  return (
    <>
      <Navbar />

      <main className="event-details-page">
        <h2>Event Details</h2>

        <div className="event-info">
          <h3>Tech Expo 2025</h3>
          <p><strong>Date:</strong> November 10, 2025</p>
          <p><strong>Time:</strong> 10:00 AM – 5:00 PM</p>
          <p><strong>Location:</strong> Patna Convention Center</p>
          <p><strong>Description:</strong> A showcase of emerging technologies, safety innovations, and crowd management tools.</p>
        </div>

        <div className="crowd-status">
          <h4>Crowd Status</h4>
          <p>Current Density: Moderate</p>
          <p>Alerts: None</p>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default EventDetails;