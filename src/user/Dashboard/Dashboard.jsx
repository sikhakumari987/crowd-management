import React from 'react';
import './Dashboard.css';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const UserDashboard = () => {
  return (
    <>
      <Navbar />

      <main className="user-dashboard">
        <h2>Welcome, User!</h2>
        <p className="dashboard-intro">
          Here's a quick overview of your upcoming events and crowd status.
        </p>

        <section className="event-preview">
          <div className="event-card">
            <h3>Tech Expo 2025</h3>
            <p>Date: Nov 10, 2025</p>
            <p>Location: Patna Convention Center</p>
            <a href="/user/event-details">View Details</a>
          </div>

          <div className="event-card">
            <h3>Safety Awareness Drive</h3>
            <p>Date: Nov 18, 2025</p>
            <p>Location: Gandhi Maidan</p>
            <a href="/user/event-details">View Details</a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default UserDashboard;