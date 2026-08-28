import { useNavigate } from 'react-router-dom'
import { formatCount, formatDuration, timeAgo } from '../utils/format'

export default function VideoCard({ video }) {
  const navigate = useNavigate()
  const { id, snippet, statistics, contentDetails } = video

  const videoId = typeof id === 'string' ? id : id.videoId

  return (
    <div className="video-card" onClick={() => navigate(`/watch/${videoId}`)}>
      <div className="thumbnail">
        <img src={snippet.thumbnails.high?.url || snippet.thumbnails.medium?.url} alt={snippet.title} />
        {contentDetails?.duration && (
          <span className="duration">{formatDuration(contentDetails.duration)}</span>
        )}
      </div>
      <div className="video-info">
        <div className="channel-avatar">{snippet.channelTitle?.[0]}</div>
        <div className="video-text">
          <div className="title">{snippet.title}</div>
          <div className="meta">
            {snippet.channelTitle}
            <br />
            {statistics ? `${formatCount(statistics.viewCount)} views • ` : ''}
            {timeAgo(snippet.publishedAt)}
          </div>
        </div>
      </div>
    </div>
  )
}
