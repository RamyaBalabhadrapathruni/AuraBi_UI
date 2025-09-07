import React, {useEffect, useState} from 'react'
import data from '../data/insights.json'

const insights = data[0]
const STORAGE_KEY = 'transenergy_recommendations_v1'
const HISTORY_KEY = 'transenergy_recommendations_history_v1'

function gatherRecommendations(src){
  const items = []
  ;(src.geographic_patterns || []).forEach(p=>{
    if(p.actionable_recommendations) p.actionable_recommendations.forEach(t=>items.push({text:t, source: p.pattern_type, link:'#geographic'}))
  })
  ;(src.duration_intelligence || []).forEach(d=>{
    if(d.optimization_strategy) items.push({text:d.optimization_strategy, source: d.pattern_category, link:'#duration'})
  })
  ;(src.vendor_intelligence || []).forEach(v=>{
    if(v.strategic_recommendations) v.strategic_recommendations.forEach(t=>items.push({text:t, source: v.vendor_name, link:`/vendors#${encodeURIComponent(v.vendor_name)}`}))
  })
  ;(src.cost_intelligence || []).forEach(c=>{
    if(c.optimization_potential) items.push({text: c.optimization_potential, source: c.cost_category, link:'#costs'})
  })
  ;(src.predictive_alerts || []).forEach(a=>{
    if(a.recommended_actions) a.recommended_actions.forEach(t=>items.push({text:t, source: a.alert_category, link:'/alerts'}))
  })
  ;(src.strategic_opportunities || []).forEach(s=>{
    if(s.implementation_roadmap) s.implementation_roadmap.forEach(t=>items.push({text:t, source: s.opportunity_type, link:'#strategic'}))
  })
  ;(src.cross_dimensional_insights || []).forEach(c=>{
    if(c.advanced_recommendations) c.advanced_recommendations.forEach(t=>items.push({text:t, source: 'Cross-dim', link:'#cross'}))
  })
  ;(src.intelligent_anomalies || []).forEach(a=>{
    if(a.corrective_strategy) items.push({text:a.corrective_strategy, source: a.anomaly_type, link:'#anomalies'})
  })

  // Deduplicate
  const seen = new Set()
  const dedup = []
  items.forEach(i=>{
    const key = i.text.trim()
    if(!seen.has(key)){
      seen.add(key)
      dedup.push(i)
    }
  })
  return dedup
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  }catch(e){return {}}
}

function saveState(state){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function addToHistory(item){
  try{
    const raw = localStorage.getItem(HISTORY_KEY)
    const arr = raw ? JSON.parse(raw) : []
    arr.unshift({...item, doneAt:new Date().toISOString()})
    localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0,200)))
  }catch(e){console.warn(e)}
}

export default function RecommendationsPanel({limit=8}){
  const all = gatherRecommendations(insights)
  const [state, setState] = useState(() => loadState())
  const [history, setHistory] = useState(() => { try{ const r = localStorage.getItem(HISTORY_KEY); return r? JSON.parse(r): [] }catch(e){return []} })

  useEffect(()=>{saveState(state)},[state])

  function setPriority(idx, level){
    const key = `r${idx}`
    const next = {...state, [key]:{priority:level}}
    setState(next)
  }

  function markDone(idx){
    const rec = all[idx]
    const key = `r${idx}`
    const next = {...state}
    next[key] = {...next[key], done:true, doneAt:new Date().toISOString()}
    setState(next)
    addToHistory({text:rec.text, source:rec.source, priority: next[key].priority || 'Medium'})
    setHistory(prev=>{const n=[{text:rec.text, source:rec.source, priority: next[key].priority||'Medium', doneAt: new Date().toISOString()}, ...prev].slice(0,200); localStorage.setItem(HISTORY_KEY, JSON.stringify(n)); return n})
  }

  function sendEmail(recs){
    const subject = encodeURIComponent('TransEnergy Recommendations')
    const body = encodeURIComponent(recs.map((r,i)=>`${i+1}. ${r.text} (Source: ${r.source})`).join('\n'))
    // open default mail client
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div className="card col-span-12" style={{marginTop:12}} id="recommendations">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h3>Recommended Next Steps</h3>
        <div className="muted-small">Aggregated from insights</div>
      </div>
      <div style={{marginTop:8}}>
        <ol style={{paddingLeft:18,margin:0}}>
          {all.slice(0,limit).map((r,idx)=>(
            <li key={idx} style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,marginBottom:6}}>{r.text}</div>
                  <div className="muted-small">Source: {r.source}</div>
                  <div style={{marginTop:6}}>
                    <a href={r.link} onClick={(e)=>{
                      // allow internal deep links
                    }} className="muted-small">Go to section</a>
                  </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:8,alignItems:'flex-end'}}>
                  <div>
                    <label className="muted-small">Priority</label>
                    <div style={{display:'flex',gap:6,marginTop:6}}>
                      {['High','Medium','Low'].map(l=>{
                        const key = `r${idx}`
                        const current = state[key]?.priority || 'Medium'
                        return (
                          <button key={l} className="btn" style={{background: current===l? 'var(--accent)' : 'rgba(255,255,255,0.04)', color: current===l? '#111827' : '#fff'}} onClick={()=>setPriority(idx,l)}>{l}</button>
                        )
                      })}
                    </div>
                  </div>
                  <div style={{display:'flex',gap:6}}>
                    <button className="btn" onClick={()=>sendEmail([r])}>Send Mail</button>
                    <button className="btn" onClick={()=>markDone(idx)}>Mark Done</button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div style={{marginTop:12}}>
        <h4>Completed (history)</h4>
        {history.length ? (
          <ul style={{paddingLeft:18}}>
            {history.map((h,idx)=>(<li key={idx} className="muted-small">{h.doneAt.split('T')[0]} — {h.text} <span style={{marginLeft:8,fontWeight:600}}>{h.priority}</span></li>))}
          </ul>
        ) : <div className="muted-small">No completed recommendations yet.</div>}
      </div>
    </div>
  )
}
