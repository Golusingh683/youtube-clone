import axios from 'axios'

const BASE_URL = 'https://www.googleapis.com/youtube/v3'
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

const youtubeApi = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY,
  },
})

// Get trending / popular videos for the home page
export const fetchPopularVideos = async (regionCode = 'US') => {
  const { data } = await youtubeApi.get('/videos', {
    params: {
      part: 'snippet,statistics,contentDetails',
      chart: 'mostPopular',
      regionCode,
      maxResults: 24,
    },
  })
  return data.items
}

// Search videos by keyword
export const searchVideos = async (query) => {
  // Step 1: search returns video IDs
  const { data: searchData } = await youtubeApi.get('/search', {
    params: {
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults: 24,
    },
  })

  const videoIds = searchData.items.map((item) => item.id.videoId).join(',')
  if (!videoIds) return []

  // Step 2: fetch full details (views, duration, etc.) for those IDs
  const { data: videoData } = await youtubeApi.get('/videos', {
    params: {
      part: 'snippet,statistics,contentDetails',
      id: videoIds,
    },
  })
  return videoData.items
}

// Get a single video's full details (for the watch page)
export const fetchVideoDetails = async (videoId) => {
  const { data } = await youtubeApi.get('/videos', {
    params: {
      part: 'snippet,statistics,contentDetails',
      id: videoId,
    },
  })
  return data.items[0]
}

// Get videos related to a channel (used as "related videos" on the watch page)
export const fetchVideosByChannel = async (channelId) => {
  const { data } = await youtubeApi.get('/search', {
    params: {
      part: 'snippet',
      channelId,
      type: 'video',
      order: 'date',
      maxResults: 10,
    },
  })
  return data.items
}

// Get comments for a video
export const fetchComments = async (videoId) => {
  try {
    const { data } = await youtubeApi.get('/commentThreads', {
      params: {
        part: 'snippet',
        videoId,
        maxResults: 20,
        order: 'relevance',
      },
    })
    return data.items
  } catch (err) {
    // Comments can be disabled on some videos — fail gracefully
    return []
  }
}
