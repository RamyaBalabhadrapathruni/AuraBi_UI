import React, {useEffect, useState} from 'react'
import {fetchInsights} from '../services/api'
import PerformanceChart from '../widgets/PerformanceChart'

export default function Costs(){
  const [data,setData] = useState(null)
  useEffect(()=>{fetchInsights({useMock:true}).then(d=>setData(d))},[])

  return (
    <div className="grid">
      <div className="card col-span-8">
        <h2>Cost Intelligence</h2>
        <div className="muted-small">Track budget variance and cost drivers</div>
        {data ? <PerformanceChart costs={data.costs} /> : <div className="skeleton" style={{height:260}}/>}
      </div>
      <div className="card col-span-4">
        <h3>Budget Summary</h3>
        <div style={{marginTop:12}}>
          <div className="muted-small">This month</div>
          <div style={{fontWeight:700,fontSize:18}}>Actual: $94,200</div>
          <div className="muted-small">Variance: <span style={{color:'#F59E0B'}}>-$4,800 (5%)</span></div>
        </div>
      </div>
    </div>
  )
}
