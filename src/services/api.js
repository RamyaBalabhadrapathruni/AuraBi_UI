import axios from 'axios'

const CACHE_KEY = 'transenergy_cache_v1'

async function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

export async function fetchInsights({useMock=true} = {}){
  const start = Date.now()
  if(useMock){
    // simulate network and return mock payload
    await sleep(600)
    return mockPayload()
  }

  // real webhook fetch with retry
  const url = process.env.VITE_WEBHOOK_URL || '/api/insights'
  let attempts = 0
  while(attempts < 3){
    try{
      const res = await axios.get(url, {timeout:3000})
      const elapsed = Date.now()-start
      if(elapsed > 3000) console.warn('fetch took longer than 3s')
      const validated = validateData(res.data)
      localStorage.setItem(CACHE_KEY, JSON.stringify({ts:Date.now(),data:validated}))
      return validated
    }catch(e){
      attempts++
      if(attempts>=3) break
      await sleep(500 * attempts)
    }
  }

  // fallback to cache
  const cached = localStorage.getItem(CACHE_KEY)
  if(cached) return JSON.parse(cached).data
  throw new Error('Unable to fetch insights')
}

function validateData(d){
  // basic validation
  if(!d) throw new Error('empty')
  return d
}

function mockPayload(){
  return {
    generatedAt: new Date().toISOString(),
    metrics:{
      totalShipments: 1245,
      onTimeRate: 0.88,
      avgDurationHours: 72,
      costVariancePct: -0.04
    },
    vendors: Array.from({length:6}).map((_,i)=>({
      id:`v${i+1}`,
      name:`Atlas Logistics ${i+1}`,
      rating: (4.2 - i*0.2).toFixed(2),
      specialization: i%2===0? 'VLCC' : 'Shuttle',
      score: Math.round(80 - i*6)
    })),
    routes: Array.from({length:8}).map((_,i)=>({
      id:`r${i+1}`,
      from:[-10 + i*5, 20 + (i%3)*4],
      to:[10 + i*3, -5 + (i%2)*6],
      traffic: Math.round(Math.random()*1000),
      risk: ['low','medium','high'][Math.floor(Math.random()*3)]
    })),
    costs: Array.from({length:12}).map((_,i)=>({
      month: i+1,
      budget: 100000 + Math.round(Math.random()*40000),
      actual: 90000 + Math.round(Math.random()*60000)
    })),
    alerts: [{
      id:'a1',
      title:'Potential delay on Route r3',
      severity:'high',
      confidence:0.86,
      details:'Weather pattern indicates likely delay of 12-24 hours.'
    }]
  }
}
