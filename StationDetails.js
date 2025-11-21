import React from "react";
import "./StationDetails.css";
import { useParams } from "react-router-dom";

export default function StationDetails() {
  const { id } = useParams();

  return (
    <div className="details-container">
      <h2>Station ID: {id}</h2>
      <p>Details and live telemetry will be displayed here.</p>
    </div>
  );
}
