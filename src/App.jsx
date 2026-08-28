import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Watch from './pages/Watch'

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <>
      <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className="app">
        <Sidebar collapsed={sidebarCollapsed} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search/:query" element={<Home />} />
            <Route path="/watch/:videoId" element={<Watch />} />
          </Routes>
        </main>
      </div>
    </>
  )
}
