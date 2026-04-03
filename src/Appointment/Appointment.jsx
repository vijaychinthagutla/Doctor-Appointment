import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./Appointment.css";

export default function Appointment() {
  const [appoint, setAppoint] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const newAppt = {
      id: uuidv4(),
      title: title,
      date: date,
      day: new Date(date).getDay(),
      isStar: false,
    };

    setAppoint((prev) => [...prev, newAppt]);
    setTitle("");
    setDate("");
  }

  function toggleStar(id) {
    setAppoint((prev) =>
      prev.map((appt) =>
        appt.id === id ? { ...appt, isStar: !appt.isStar } : appt
      )
    );
  }

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return (
    <div className="container">
      <div className="card">
        <div className="form-section">
          <h1>Add Appointment</h1>

          <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter appointment title"
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit">Add Appointment</button>
          </form>
        </div>

        <div className="image-section">
          <img
            src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
            alt="doctor"
          />
        </div>
      </div>

      <hr />

      <div className="list-section">
        <h2>Appointments</h2>

        {appoint.length === 0 ? (
          <p className="empty">No appointments yet. Add one above!</p>
        ) : (
          appoint.map((appt) => (
            <div key={appt.id} className="appointment-card">
              <div>
                <h5>{appt.title}</h5>
                <p>
                  Date: {appt.date} ({dayNames[appt.day]})
                </p>
              </div>

              <button onClick={() => toggleStar(appt.id)}>
                {appt.isStar ? "⭐" : "☆"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
