import React, { useState } from 'react';
import './CreateEvent.css';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const CreateEvent = () => {
  const [eventName, setEventName] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    // TODO: Send event data to backend
    console.log('Creating event:', {
      eventName,
      location,
      date,
      time,
      description,
    });
  };

  return (
    <>
      <Navbar />

      <main className="create-event-page">
        <div className="create-event-box">
          <h2>Create New Event</h2>
          <form onSubmit={handleCreate}>
            <label>Event Name</label>
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              required
            />

            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <label>Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of the event"
            />

            <button type="submit">Create Event</button>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default CreateEvent;