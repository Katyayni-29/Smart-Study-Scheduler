import React, { useState } from "react";

function AddTask({ addTask }) {
  const [subject, setSubject] = useState("");
  const [hours, setHours] = useState("");
  const [priority, setPriority] = useState("High");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !hours || !date) return;

    addTask({
      subject,
      hours,
      priority,
      date,
      completed: false
    });

    setSubject("");
    setHours("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        type="number"
        placeholder="Hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      <button>Add</button>
    </form>
  );
}

export default AddTask;