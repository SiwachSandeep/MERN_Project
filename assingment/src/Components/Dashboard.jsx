import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard</h2>
      <nav>
        <Link to="/agents">Add Agents</Link> |{" "}
        <Link to="/upload">Upload List</Link>
      </nav>
    </div>
  );
}

export default Dashboard;
