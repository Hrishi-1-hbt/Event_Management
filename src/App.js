// src/App.js
import React, { useEffect, useState } from 'react';

// ✅ Import all components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import EventForm from './components/EventForm';
import EventsList from './components/EventsList';
import Contact from './components/Contact';
import Footer from './components/Footer';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [events, setEvents] = useState([]);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventType, setEventType] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // ✅ Fetch events on load
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch(`${API_URL}/events`);
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  const addEvent = async () => {
    if (!eventName.trim() || !eventDate || !eventLocation.trim()) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: eventName,
          date: eventDate,
          location: eventLocation,
          description: eventDescription,
          type: eventType,
        }),
      });

      const data = await res.json();
      setEvents([...events, data]);

      setEventName('');
      setEventDate('');
      setEventLocation('');
      setEventDescription('');
      setEventType('');
      setShowForm(false);
    } catch (err) {
      console.error('Error adding event:', err);
      alert('Failed to add event');
    }
    setLoading(false);
  };

  const deleteEvent = async (id) => {
    try {
      await fetch(`${API_URL}/events/${id}`, { method: 'DELETE' });
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      console.error('Error deleting event:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-red-50">

      {/* ✅ NAVBAR */}
      <Navbar onCreateClick={() => setShowForm(true)} />

      {/* ✅ HERO */}
      <Hero onCreateClick={() => setShowForm(true)} />

      {/* ✅ STATS */}
      <Stats eventCount={events.length} />

      {/* ✅ ABOUT */}
      <About />

      {/* ✅ SERVICES */}
      <Services />

      {/* ✅ EVENT FORM MODAL */}
      {showForm && (
        <EventForm
          eventName={eventName}
          setEventName={setEventName}
          eventDate={eventDate}
          setEventDate={setEventDate}
          eventLocation={eventLocation}
          setEventLocation={setEventLocation}
          eventDescription={eventDescription}
          setEventDescription={setEventDescription}
          eventType={eventType}
          setEventType={setEventType}
          loading={loading}
          onSubmit={addEvent}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* ✅ EVENTS LIST */}
      <EventsList
        events={events}
        onDelete={deleteEvent}
        onCreateClick={() => setShowForm(true)}
      />

      {/* ✅ CONTACT */}
      <Contact />

      {/* ✅ FOOTER */}
      <Footer />

    </div>
  );
}

export default App;
