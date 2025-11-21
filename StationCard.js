import React from "react";
import "./StationCard.css";

export default function StationCard({ id, data }) {
  const fault = (data?.faultProb ?? 0);
  const avail = (data?.status === "free" || (data?.availProb ?? 0) > 0.5 || data?.status === "available");

  return (
    <div className="station-card">
      <div className="header">
        <h3>{id}</h3>
        <div className="meta">{data?.lastSeen ? new Date(data.lastSeen).toLocaleString() : "—"}</div>
      </div>

      <div className="rows">
        <div>Temp: <b>{data?.temp ?? "-"}</b>°C</div>
        <div>Current: <b>{data?.current ?? "-"}</b> A</div>
        <div>Voltage: <b>{data?.voltage ?? "-"}</b> V</div>
        <div>Smoke: <b>{data?.smoke ?? "-"}</b></div>
        <div>Distance: <b>{data?.distance ?? "-"}</b> cm</div>
      </div>

      <div className="status-row">
        <div style={{color: fault>0.5 ? "crimson":"green"}}>
          Fault risk: {(fault*100).toFixed(1)}%
        </div>
        <div style={{color: avail ? "green":"gray"}}>
          {avail ? "Available" : "Occupied / Unsafe"}
        </div>
      </div>
    </div>
  );
}