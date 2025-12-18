/**
 * YouTube Adapter
 * Handles extraction and transformation of YouTube data
 */

import type { ExhibitData, Exhibit } from '@/types'

/**
 * Extracts video ID from various YouTube URL formats
 */
export function extractVideoId(url: string): string | null {
  const patterns = [
    // Standard watch URL: https://www.youtube.com/watch?v=VIDEO_ID
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    // Short URL: https://youtu.be/VIDEO_ID
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    // Embed URL: https://www.youtube.com/embed/VIDEO_ID
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    // Shorts URL: https://www.youtube.com/shorts/VIDEO_ID
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match && match[1]) {
      return match[1]
    }
  }

  return null
}

/**
 * Generates YouTube thumbnail URL from video ID
 * Uses mqdefault (320x180) for performance - good balance of quality and size
 */
export function getThumbnailUrl(videoId: string, quality: 'default' | 'mq' | 'hq' | 'sd' | 'maxres' = 'mq'): string {
  const qualityMap = {
    default: 'default',
    mq: 'mqdefault',
    hq: 'hqdefault', 
    sd: 'sddefault',
    maxres: 'maxresdefault',
  }
  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`
}

/**
 * Fetches video title using oEmbed (no API key required)
 * Falls back to provided title or generic title if fetch fails
 */
export async function fetchVideoTitle(videoId: string, fallbackTitle?: string): Promise<string> {
  try {
    const oEmbedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    const response = await fetch(oEmbedUrl)
    
    if (!response.ok) {
      throw new Error(`oEmbed request failed: ${response.status}`)
    }

    const data = await response.json()
    return data.title || fallbackTitle || `Video ${videoId}`
  } catch (error) {
    console.warn(`Failed to fetch title for ${videoId}:`, error)
    return fallbackTitle || `Filmina ${videoId.slice(0, 6)}`
  }
}

/**
 * Transforms raw exhibit data into a fully processed Exhibit
 */
export async function processExhibitData(data: ExhibitData): Promise<Exhibit> {
  const videoId = extractVideoId(data.youtubeUrl)
  
  if (!videoId) {
    throw new Error(`Invalid YouTube URL: ${data.youtubeUrl}`)
  }

  // Fetch title only if not provided
  const title = data.title || await fetchVideoTitle(videoId)
  
  return {
    ...data,
    title,
    videoId,
    thumbnailUrl: getThumbnailUrl(videoId),
  }
}

/**
 * Opens YouTube video in a new tab
 * This is the fallback for when in-world video is not feasible
 */
export function openVideoInNewTab(videoId: string): void {
  window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer')
}

/**
 * Gets the embed URL for the video (for future use with in-world screens)
 * Note: Embedding in WebXR has CORS/DRM limitations
 */
export function getEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1`
}
