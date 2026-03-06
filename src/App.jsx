import React, { useState } from 'react';

export default function App() {
  const [flights, setFlights] = useState([
    { id: 1, number: "AI-2026", status: "On Time" },
    { id: 2, number: "BA-101", status: "On Time" },
    { id: 3, number: "LH-505", status: "On Time" }
  ]);

  // This function finds the specific flight and changes its status
  const toggleStatus = (id) => {
    setFlights(flights.map(flight => 
      flight.id === id 
        ? { ...flight, status: flight.status === "On Time" ? "Delayed" : "On Time" } 
        : flight
    ));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Live Flight Status</h1>
      {flights.map((flight) => (
        <div key={flight.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
          <h3>Flight: {flight.number}</h3>
          <p>Status: <strong>{flight.status}</strong></p>
          <button onClick={() => toggleStatus(flight.id)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}