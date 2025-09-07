import React from 'react'
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapView({routes=[]}){
  const center = [0,0]
  const legend = (
    <div style={{position:'absolute',right:8,top:8,zIndex:4000,background:'rgba(0,0,0,0.45)',padding:8,borderRadius:6,fontSize:12}}>
      <div style={{marginBottom:6,fontWeight:700}}>Risk</div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}><div style={{width:12,height:12,background:'#F59E0B'}}></div>High</div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}><div style={{width:12,height:12,background:'#FBBF24'}}></div>Medium</div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}><div style={{width:12,height:12,background:'#60A5FA'}}></div>Low</div>
    </div>
  )

  return (
    <div style={{height:240,position:'relative'}}>
      {legend}
      <MapContainer center={center} zoom={2} style={{height:'100%',borderRadius:8}}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {routes.map(r=> (
          <React.Fragment key={r.id}>
            <Polyline positions={[r.from.slice().reverse(), r.to.slice().reverse()]} color={r.risk==='high'? '#F59E0B' : r.risk==='medium'? '#FBBF24' : '#60A5FA'} weight={3} opacity={0.9} />
            <Marker position={r.from.slice().reverse()}>
              <Popup>{r.id} from</Popup>
            </Marker>
            <Marker position={r.to.slice().reverse()}>
              <Popup>{r.id} to</Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  )
}
