import React, { useState } from "react";
import axios from "axios";

let initialState = { name: "", email: "", mobile: "", password: "" };
function Agents() {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/agents", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Agent added successfully!");
      setForm(initialState)
    } catch (err) {
      setMessage("Error adding agent");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Add Agent</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="mobile"
          placeholder="Mobile"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <button type="submit">Add Agent</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Agents;
