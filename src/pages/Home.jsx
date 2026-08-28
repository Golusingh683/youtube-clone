import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import VideoGrid from '../components/VideoGrid'
import { fetchPopularVideos, searchVideos } from '../api/youtube'

const CHIPS = ['All', 'Music', 'Gaming', 'Cooking', 'Coding', 'News', 'Sports', 'Comedy', 'Travel']

export default function Home() {
  const { query } = useParams() // present only on /search/:query
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeChip, setActiveChip] = useState('All')
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadVideos = async () => {
      setLoading(true)
      setError(null)
      try {
        let results
        if (query) {
          results = await searchVideos(query)
        } else if (activeChip === 'All') {
          results = await fetchPopularVideos()
        } else {
          results = await searchVideos(activeChip)
        }
        setVideos(results)
      } catch (err) {
        console.error(err)
        setError('Could not load videos. Check your API key in the .env file.')
      } finally {
        setLoading(false)
      }
    }
    loadVideos()
  }, [query, activeChip])

  return (
    <div>
      {!query && (
        <div className="chips">
          {CHIPS.map((chip) => (
            <div
              key={chip}
              className={`chip ${activeChip === chip ? 'active' : ''}`}
              onClick={() => setActiveChip(chip)}
            >
              {chip}
            </div>
          ))}
        </div>
      )}

      {error ? (
        <div className="status-msg error">{error}</div>
      ) : (
        <VideoGrid videos={videos} loading={loading} />
      )}
    </div>
  )
}
