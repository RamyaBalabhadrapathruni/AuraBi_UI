import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Vendors from './pages/Vendors'
import Costs from './pages/Costs'
import Alerts from './pages/Alerts'
import Analytics from './pages/Analytics'

function Header() {
  return (
    <header className="header">
      <div className="brand">TransEnergy</div>
      <nav>
        <Link to="/">Insights</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/vendors">Vendors</Link>
        <Link to="/costs">Costs</Link>
        <Link to="/alerts">Alerts</Link>
      </nav>
    </header>
  )
}

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/costs" element={<Costs />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  )
}
