import React from "react";

export default function SensorGauge({ label, value, unit }) {

  return (

    <div style={{padding:8,background:"#fff",borderRadius:8,boxShadow:"0 4px 8px rgba(0,0,0,0.03)"}}>

      <div style={{fontSize:13,color:"var(--muted)"}}>{label}</div>

      <div style={{fontWeight:700,fontSize:18}}>{value ?? "-" } {unit ?? ""}</div>

    </div>

  );

}