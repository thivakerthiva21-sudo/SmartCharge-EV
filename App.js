import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StationLocator from "./pages/StationLocator";
import StationDetails from "./pages/StationDetails";
import Predictions from "./pages/Predictions";
import AdminPanel from "./pages/AdminPanel";

import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/stations" element={<StationLocator />} />
        <Route path="/stations/:id" element={<StationDetails />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
