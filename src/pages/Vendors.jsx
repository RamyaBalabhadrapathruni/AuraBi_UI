import React, {useEffect, useState} from 'react'
import {fetchInsights} from '../services/api'

function VendorTable({vendors}){
  return (
    <table className="table">
      <thead>
        <tr><th>Vendor</th><th>Specialization</th><th>Rating</th><th>Score</th></tr>
      </thead>
      <tbody>
        {vendors.map(v=> (
          <tr key={v.id} id={v.name}>
            <td>{v.name}</td>
            <td>{v.specialization}</td>
            <td>{v.rating}</td>
            <td><span className="badge">{v.score}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Vendors(){
  const [data,setData] = useState(null)
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    fetchInsights({useMock:true}).then(d=>{setData(d);setLoading(false)})
  },[])

  return (
    <div className="grid">
      <div className="card col-span-12">
        <h2>Vendor Intelligence</h2>
        {loading && <div className="skeleton" style={{height:200}} />}
        {data && <VendorTable vendors={data.vendors} />}
      </div>
    </div>
  )
}
