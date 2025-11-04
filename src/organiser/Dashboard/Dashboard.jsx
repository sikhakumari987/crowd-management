import React from 'react';
import './Dashboard.css';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const OrganizerDashboard = () => {
  return (
    <>
      <Navbar />

      <main className="organizer-dashboard">
        <h2>Welcome, Organizer!</h2>
        <p className="dashboard-intro">
          Manage your events, monitor crowd status, and respond to alerts in real time.
        </p>

        <section className="event-actions">
          <div className="action-card">
            <h3>Create New Event</h3>
            <p>Set up a new event with location, time, and crowd zones.</p>
            <a href="/organizer/create-event">Go to Event Creator</a>
          </div>

          <div className="action-card">
            <h3>Manage Existing Events</h3>
            <p>Update details, view crowd data, and resolve incidents.</p>
            <a href="/organizer/manage-events">View Your Events</a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default OrganizerDashboard;