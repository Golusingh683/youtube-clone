import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Header({ onToggleSidebar }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search/${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        <div className="menu-icon" onClick={onToggleSidebar}>☰</div>
        <div className="logo" onClick={() => navigate('/')}>
          <span className="logo-icon">▶</span> YouTube
        </div>
      </div>

      <form className="header-center" onSubmit={handleSearch}>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">🔍</button>
        </div>
      </form>

      <div className="header-right">
        <div className="icon-btn">📹</div>
        <div className="icon-btn">🔔</div>
        <div className="avatar">U</div>
      </div>
    </header>
  )
}
