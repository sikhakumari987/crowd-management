import React from 'react';
import './Landing.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const Landing = () => {
  return (
    <>
      <Navbar />

      <main className="landing">
        {/* Hero Section */}
        <section className="hero">
          <h1>CrowdSafe</h1>
          <p>Smart crowd monitoring for safer, smoother events.</p>
          <a href="/login" className="cta-button">Login to Monitor Events</a>
        </section>

        {/* Features Section */}
        <section className="features">
          <div className="feature-card">
            <h3>Real-Time Crowd Data</h3>
            <p>Track density, movement, and alerts across zones instantly.</p>
          </div>
          <div className="feature-card">
            <h3>Role-Based Dashboards</h3>
            <p>Custom views for users, organizers, admins, and super admins.</p>
          </div>
          <div className="feature-card">
            <h3>Incident Logging</h3>
            <p>Report and resolve crowd-related issues with structured logs.</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Landing;