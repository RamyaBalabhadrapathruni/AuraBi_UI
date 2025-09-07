import React from 'react'
import {LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, BarChart, Bar} from 'recharts'

export default function PerformanceChart({costs=[]}){
  const data = costs.map(c=>({name:`M${c.month}`,Budget:c.budget,Actual:c.actual}))

  return (
    <div style={{height:260}}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{left:0,right:20}}>
          <XAxis dataKey="name" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Budget" stroke="#60A5FA" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="Actual" stroke="#F59E0B" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
