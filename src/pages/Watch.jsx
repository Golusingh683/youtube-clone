import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import YouTube from 'react-youtube'
import { fetchVideoDetails, fetchVideosByChannel, fetchComments } from '../api/youtube'
import { formatCount, timeAgo } from '../utils/format'

export default function Watch() {
  const { videoId } = useParams()
  const navigate = useNavigate()

  const [video, setVideo] = useState(null)
  const [related, setRelated] = useState([])
  const [comments, setComments] = useState([])
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      window.scrollTo(0, 0)
      try {
        const videoData = await fetchVideoDetails(videoId)
        setVideo(videoData)

        if (videoData?.snippet?.channelId) {
          const relatedVideos = await fetchVideosByChannel(videoData.snippet.channelId)
          setRelated(relatedVideos.filter((v) => v.id.videoId !== videoId))
        }

        const commentData = await fetchComments(videoId)
        setComments(commentData)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [videoId])

  if (loading) return <div className="status-msg">Loading video...</div>
  if (!video) return <div className="status-msg">Video not found.</div>

  const { snippet, statistics } = video

  return (
    <div className="watch-page active">
      <div className="watch-main">
        <div className="back-btn" onClick={() => navigate('/')}>← Back to Home</div>

        <div className="player">
          <YouTube
            videoId={videoId}
            opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1 } }}
            className="yt-player"
          />
        </div>

        <div className="watch-title">{snippet.title}</div>

        <div className="watch-meta-row">
          <div className="channel-row">
            <div className="channel-avatar">{snippet.channelTitle?.[0]}</div>
            <div>
              <div className="channel-name">{snippet.channelTitle}</div>
              <div className="subs">{formatCount(statistics.subscriberCount)} subscribers</div>
            </div>
            <button
              className="subscribe-btn"
              style={subscribed ? { background: '#272727', color: '#fff' } : {}}
              onClick={() => setSubscribed(!subscribed)}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>
          <div className="action-btns">
            <div className="action-btn">👍 {formatCount(statistics.likeCount)}</div>
            <div className="action-btn">👎</div>
            <div className="action-btn">↗️ Share</div>
            <div className="action-btn">⬇️ Download</div>
          </div>
        </div>

        <div className="description-box">
          <div className="views-date">
            {formatCount(statistics.viewCount)} views • {timeAgo(snippet.publishedAt)}
          </div>
          <div>{snippet.description}</div>
        </div>

        <div className="comments-section">
          <div className="comments-count">{formatCount(statistics.commentCount)} Comments</div>
          <div>
            {comments.length === 0 && <div className="status-msg">No comments to show.</div>}
            {comments.map((c) => {
              const top = c.snippet.topLevelComment.snippet
              return (
                <div className="comment" key={c.id}>
                  <div className="channel-avatar">{top.authorDisplayName?.[0]}</div>
                  <div className="comment-body">
                    <div className="comment-author">
                      {top.authorDisplayName}
                      <span>{timeAgo(top.publishedAt)}</span>
                    </div>
                    <div className="comment-text">{top.textDisplay}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="watch-sidebar">
        {related.map((v) => (
          <div
            className="rec-card"
            key={v.id.videoId}
            onClick={() => navigate(`/watch/${v.id.videoId}`)}
          >
            <div className="rec-thumb">
              <img src={v.snippet.thumbnails.medium.url} alt={v.snippet.title} />
            </div>
            <div className="rec-text">
              <div className="title">{v.snippet.title}</div>
              <div className="meta">
                {v.snippet.channelTitle}
                <br />
                {timeAgo(v.snippet.publishedAt)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
