import React, {useEffect, useState} from 'react'
import {fetchInsights} from '../services/api'

export default function Alerts(){
  const [data,setData] = useState(null)
  useEffect(()=>{fetchInsights({useMock:true}).then(d=>setData(d))},[])

  return (
    <div className="grid">
      <div className="card col-span-12">
        <h2>Predictive Alerts</h2>
        <div className="muted-small">Early warnings for delays, cost overruns, and risks.</div>
        <div style={{marginTop:12}}>
          {data?.alerts?.length ? data.alerts.map(a=> (
            <div key={a.id} style={{padding:12,marginBottom:8,background:'rgba(255,255,255,0.02)',borderRadius:6}}>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <div style={{fontWeight:700}}>{a.title}</div>
                <div className="badge">{a.severity.toUpperCase()}</div>
              </div>
              <div className="muted-small">Confidence: {Math.round(a.confidence*100)}%</div>
              <div style={{marginTop:6}} className="muted-small">{a.details}</div>
            </div>
          )) : <div className="muted-small">No predictive alerts at this time.</div>}
        </div>
      </div>
    </div>
  )
}
