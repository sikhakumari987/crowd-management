import React from 'react';
import './ManageEvents.css';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const ManageEvents = () => {
  // TODO: Replace with dynamic event list from backend
  const events = [
    {
      id: 1,
      name: 'Tech Expo 2025',
      date: '2025-11-10',
      location: 'Patna Convention Center',
      status: 'Scheduled',
    },
    {
      id: 2,
      name: 'Safety Awareness Drive',
      date: '2025-11-18',
      location: 'Gandhi Maidan',
      status: 'Live',
    },
  ];

  return (
    <>
      <Navbar />

      <main className="manage-events-page">
        <h2>Your Events</h2>
        <div className="event-list">
          {events.map((event) => (
            <div className="event-item" key={event.id}>
              <div className="event-info">
                <h3>{event.name}</h3>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Status:</strong> {event.status}</p>
              </div>
              <div className="event-actions">
                <a href={`/organizer/edit-event/${event.id}`}>Edit</a>
                <a href={`/organizer/monitor/${event.id}`}>Monitor</a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ManageEvents;