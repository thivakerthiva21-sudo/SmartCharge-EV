// src/api/backend.js
const BASE = "http://127.0.0.1:4000";

export async function sendTelemetry(payload) {
  const res = await fetch(`${BASE}/device/updateTelemetry`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-device-key": "devkey123"
    },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function getRecommendation(lat, lng) {
  const res = await fetch(`${BASE}/stations/recommend?lat=${lat}&lng=${lng}`);
  return res.json();
}

export async function getAllStations() {
  const res = await fetch(`${BASE}/stations`);
  return res.json();
}