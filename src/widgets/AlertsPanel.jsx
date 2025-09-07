import React from 'react'

export default function AlertsPanel({alerts=[]}){
  return (
    <div style={{marginTop:12}}>
      <h4>Active Alerts</h4>
      {alerts.length ? alerts.map(a=> (
        <div key={a.id} style={{marginBottom:8,padding:8,background:'rgba(255,255,255,0.02)',borderRadius:6}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontWeight:700}}>{a.title}</div>
            <div className="badge">{a.severity}</div>
          </div>
          <div className="muted-small">Confidence: {Math.round(a.confidence*100)}%</div>
          <div className="muted-small">{a.details}</div>
        </div>
      )) : <div className="muted-small">No alerts</div>}
    </div>
  )
}
