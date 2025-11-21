import React, { useEffect, useState } from "react";
import StationCard from "../components/StationCard";
import { db } from "../api/firebase";
import { ref, onValue } from "firebase/database";
import { getRecommendation } from "../api/backend";

export default function Dashboard() {
  const [stations, setStations] = useState({});
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const sref = ref(db, "/stations");
    const unsubscribe = onValue(sref, (snap) => {
      setStations(snap.val() || {});
    });
    // cleanup
    return () => unsubscribe && unsubscribe();
  }, []);

  useEffect(() => {
    // get location and request recommendation (best-effort)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        try {
          const res = await getRecommendation(lat, lng);
          if (res && res.best) setRecommendation(res.best);
        } catch (e) {
          console.warn("Recommend failed", e);
        }
      });
    }
  }, []);

  return (
    <div className="page">
      <h1>SmartCharge Dashboard</h1>

      {recommendation && (
        <div className="recommend-card">
          <h2>Recommended station: {recommendation.stationId}</h2>
          <div>Score: {(recommendation.finalScore || 0).toFixed(2)}</div>
          <div>Fault: {recommendation.faultProb}</div>
          <div>Avail: {recommendation.availProb}</div>
        </div>
      )}

      <h2>Stations</h2>
      <div className="stations-grid">
        {Object.keys(stations).length === 0 && <div>No stations yet</div>}
        {Object.keys(stations).map((k) => (
          <StationCard key={k} id={k} data={stations[k]} />
        ))}
      </div>
    </div>
  );
}
