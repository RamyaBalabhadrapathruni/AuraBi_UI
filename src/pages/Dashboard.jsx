import React, {useEffect, useState} from 'react'
import {fetchInsights} from '../services/api'
import PerformanceChart from '../widgets/PerformanceChart'
import MapView from '../widgets/MapView'
import AlertsPanel from '../widgets/AlertsPanel'
import RecommendationsPanel from '../widgets/RecommendationsPanel'

export default function Dashboard(){
  const [loading,setLoading] = useState(true)
  const [data,setData] = useState(null)
  const [error,setError] = useState(null)

  async function load(){
    setLoading(true); setError(null)
    try{
      const d = await fetchInsights({useMock:true})
      setData(d)
    }catch(e){
      setError(e.message)
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="grid">
      <div className="card col-span-8" id="shipping-insights">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <h2>Shipping Insights</h2>
          <div>
            <button className="btn" onClick={load}>Refresh</button>
          </div>
        </div>
        {loading && <div className="skeleton" style={{height:200}} />}
        {error && <div className="card">Error: {error}</div>}
        {data && (
          <div>
            <div className="metrics" style={{marginBottom:12}} id="duration">
              <div className="metric">
                <div className="muted-small">Total Shipments</div>
                <div style={{fontSize:20,fontWeight:700}}>{data.metrics.totalShipments}</div>
              </div>
              <div className="metric">
                <div className="muted-small">On-time Rate</div>
                <div style={{fontSize:20,fontWeight:700}}>{Math.round(data.metrics.onTimeRate*100)}%</div>
              </div>
              <div className="metric">
                <div className="muted-small">Avg Duration</div>
                <div style={{fontSize:20,fontWeight:700}}>{data.metrics.avgDurationHours} hrs</div>
              </div>
            </div>
            <PerformanceChart costs={data.costs} />
          </div>
        )}
      </div>

      <div className="card col-span-4" id="map">
        <h3>Route Map</h3>
        {loading && <div className="skeleton" style={{height:240}} />}
        {data && <MapView routes={data.routes} />}
  <AlertsPanel alerts={data?.alerts || []} />
      </div>
      <RecommendationsPanel />
    </div>
  )
}
