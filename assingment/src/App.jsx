import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Agents from "./Components/Agents";
import UploadList from "./Components/UploadList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/agents" element={<Agents />} />
      <Route path="/upload" element={<UploadList />} />
    </Routes>
  );
}

export default App;