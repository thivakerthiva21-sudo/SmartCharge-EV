import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar(){
  const navigate = useNavigate();
  const logout = () => navigate("/");
  return (
    <div className="navbar">
      <div className="brand">SmartCharge</div>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/stations">Stations</Link>
        <Link to="/admin">Admin</Link>
        <button onClick={logout} style={{marginLeft:12,border:"none",background:"rgba(255,255,255,0.08)",color:"#fff",padding:"6px 10px",borderRadius:6}}>Logout</button>
      </div>
    </div>
  );
}