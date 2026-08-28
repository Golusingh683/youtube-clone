import VideoCard from './VideoCard'

export default function VideoGrid({ videos, loading }) {
  if (loading) {
    return <div className="status-msg">Loading videos...</div>
  }

  if (!videos || videos.length === 0) {
    return <div className="status-msg">No videos found.</div>
  }

  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={typeof video.id === 'string' ? video.id : video.id.videoId} video={video} />
      ))}
    </div>
  )
}
