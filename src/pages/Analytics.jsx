import React from 'react'
import data from '../data/insights.json'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

const insights = data[0]

const COLORS = ['#60A5FA','#F59E0B','#EC4899','#34D399','#A78BFA']

function GeographicSummary({patterns}){
  const highTraffic = patterns.find(p=>p.pattern_type.includes('High-traffic corridor'))
  const risk = patterns.find(p=>p.pattern_type.includes('Risk'))
  const pieData = [
    {name:'High-traffic', value: highTraffic?.performance_metrics?.sample_size || 0},
    {name:'Risk-zones', value: risk?.performance_metrics?.sample_size || 0}
  ]

  return (
    <div className="card col-span-6">
      <h3>Geographic Patterns</h3>
      <div className="muted-small">Top origins/destinations and affected corridors</div>
      <div style={{height:200}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pieData} dataKey="value" innerRadius={40} outerRadius={70}>
              {pieData.map((entry, idx)=>(<Cell key={idx} fill={COLORS[idx%COLORS.length]} />))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{marginTop:8}}>
        <strong>Top origins:</strong> {highTraffic?.locations?.origins?.join(', ')}
      </div>
    </div>
  )
}

function DurationSummary({durations}){
  const barData = durations.map(d=>({name:d.pattern_category, baseline:d.duration_metrics.baseline_duration}))
  return (
    <div className="card col-span-6">
      <h3>Duration Intelligence</h3>
      <div className="muted-small">Baseline durations and reliability</div>
      <div style={{height:220}}>
        <ResponsiveContainer>
          <BarChart data={barData}>
            <XAxis dataKey="name" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip />
            <Bar dataKey="baseline" fill="#F59E0B" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function VendorReliability({vendors}){
  const barData = vendors.map(v=>({name:v.vendor_name, rating: parseFloat(v.performance_analysis.reliability_rating)}))
  return (
    <div className="card col-span-6">
      <h3>Vendor Reliability</h3>
      <div className="muted-small">Reliability ratings across vendors</div>
      <div style={{height:220}}>
        <ResponsiveContainer>
          <BarChart data={barData} layout="vertical">
            <XAxis type="number" stroke="#94A3B8" domain={[0,100]} />
            <YAxis dataKey="name" type="category" stroke="#94A3B8" width={120} />
            <Tooltip />
            <Bar dataKey="rating" fill="#60A5FA" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function CostSummary({costs}){
  const costRows = costs.map((c,i)=>({month:`M${i+1}`,variance: (c.financial_metrics?.cost_variance||'+/- 0').replace(/[^0-9\-]/g,'') }))
  // simple pie of cost categories
  const pie = insights.cost_intelligence.map((c,idx)=>({name:c.cost_category, value: idx===0? 60:40}))
  return (
    <div className="card col-span-6">
      <h3>Cost Intelligence</h3>
      <div className="muted-small">Cost variance and budget impacts</div>
      <div style={{height:180}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pie} dataKey="value" outerRadius={60} fill="#8884d8" label />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{marginTop:8}}>
        <strong>Key drivers:</strong> {insights.cost_intelligence[0].cost_drivers.join(', ')}
      </div>
    </div>
  )
}

function AlertsSummary({alerts}){
  const counts = alerts.reduce((acc,a)=>{acc[a.alert_category]=(acc[a.alert_category]||0)+a.affected_shipments.length; return acc},{})
  const pie = Object.keys(counts).map((k,idx)=>({name:k, value:counts[k]}))
  return (
    <div className="card col-span-6">
      <h3>Predictive Alerts</h3>
      <div className="muted-small">Upcoming risks and recommended actions</div>
      <div style={{height:200}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pie} dataKey="value" innerRadius={30} outerRadius={70}>
              {pie.map((entry, idx)=>(<Cell key={idx} fill={COLORS[idx%COLORS.length]} />))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{marginTop:8}}>
        <strong>Top action:</strong> {alerts[0].recommended_actions[0]}
      </div>
    </div>
  )
}

export default function Analytics(){
  return (
    <div className="grid">
      <GeographicSummary patterns={insights.geographic_patterns} />
      <DurationSummary durations={insights.duration_intelligence} />
      <VendorReliability vendors={insights.vendor_intelligence} />
      <CostSummary costs={insights.cost_intelligence} />
      <AlertsSummary alerts={insights.predictive_alerts} />
      <div className="card col-span-12">
        <h3>Strategic Opportunities</h3>
        <div className="muted-small">{insights.strategic_opportunities.map(s=>s.opportunity_type).join(' • ')}</div>
        <ul style={{marginTop:8}}>
          {insights.strategic_opportunities.map((s,idx)=>(<li key={idx}>{s.opportunity_type}: {s.implementation_roadmap[0]}</li>))}
        </ul>
      </div>
    </div>
  )
}
