export default function Sidebar({ collapsed }) {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="nav-section">
        <div className="nav-item active">
          <span>🏠</span><span className="label">Home</span>
        </div>
        <div className="nav-item">
          <span>🔥</span><span className="label">Trending</span>
        </div>
        <div className="nav-item">
          <span>📺</span><span className="label">Subscriptions</span>
        </div>
      </div>
      <div className="nav-section">
        <div className="nav-item">
          <span>📚</span><span className="label">Library</span>
        </div>
        <div className="nav-item">
          <span>🕒</span><span className="label">History</span>
        </div>
        <div className="nav-item">
          <span>⏱️</span><span className="label">Watch later</span>
        </div>
        <div className="nav-item">
          <span>👍</span><span className="label">Liked videos</span>
        </div>
      </div>
    </div>
  )
}
