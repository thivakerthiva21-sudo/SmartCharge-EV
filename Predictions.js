import React, { useState } from "react";
import { predictFault } from "../api/backend";

export default function Predictions() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const data = {
        temp: 45,
        current: 8,
        smoke: 50
      };

      const res = await predictFault(data);

      console.log("Prediction response:", res);

      setResult(res);
    } catch (err) {
      console.error("Prediction error:", err);
      setResult({ error: "Failed to fetch prediction" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ color: "white", padding: "40px" }}>
      <h2>AI Predictions</h2>

      <button
        onClick={handlePredict}
        style={{
          padding: "8px 16px",
          background: "#007bff",
          border: "none",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Predict Fault
      </button>

      {loading && <p style={{ marginTop: "20px" }}>Loading...</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          {result.error ? (
            <p style={{ color: "red" }}>{result.error}</p>
          ) : (
            <p style={{ color: "lightgreen" }}>
              Fault Probability: <strong>{result.prob.toFixed(3)}</strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
