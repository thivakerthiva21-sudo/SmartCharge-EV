import React from "react";

/**
 * SlotList shows simple slots availability.
 * Accepts: slots = [{id:"S1", status:"free"|"occupied", safe:true|false, session:{...}}]
 */
export default function SlotList({ slots }) {
  if (!slots || slots.length === 0) return <div>No slots found</div>;

  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}}>
      {slots.map(s => (
        <div key={s.id} style={{
          padding:12,
          background:"#fff",
          borderRadius:8,
          boxShadow:"0 4px 12px rgba(0,0,0,0.04)"
        }}>
          <h4>{s.id}</h4>
          <div>Status: <b style={{color:s.status==="free"?"green":"gray"}}>{s.status}</b></div>
          <div>Safe: <b style={{color:s.safe?"green":"crimson"}}>{s.safe ? "Yes":"No"}</b></div>
          {s.session && <div>Session: {s.session.user || s.session.sessionId}</div>}
        </div>
      ))}
    </div>
  );
}