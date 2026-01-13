import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { Video } from '@/types/video';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Video[] | { error: string }>
) {
  try {
    const response = await axios.get('https://www.bcci.tv/videos/highlights');
    const html = response.data;
    const $ = cheerio.load(html);
    const videos: Video[] = [];

    // Select elements that have video data. 
    // Based on previous exploration, anchor tags with class 'playerpopup' or similar structure seem to hold the data.
    // Also checking specifically for the carousel items and latest videos list.
    
    // The previous grep showed: <a ... class="playerpopup" ... data-mediaId="..." ... >
    
    $('.playerpopup').each((_, element) => {
      const el = $(element);
      const mediaId = el.attr('data-mediaid');
      const videoId = el.attr('data-videoid');
      
      if (mediaId && videoId) {
        videos.push({
          id: videoId,
          mediaId: mediaId,
          title: el.attr('data-videotitle') || '',
          // Handle the typo in the source 'data-thumbnile'
          thumbnail: el.attr('data-thumbnile') || el.attr('data-thumbnail') || '', 
          duration: el.attr('data-duration') || '',
          date: el.attr('data-videodate') || '',
          slug: el.attr('data-videoslug') || '',
          views: el.attr('data-videoview') || '',
          category: el.attr('data-type') || 'Other',
        });
      }
    });

    // Remove duplicates based on mediaId
    const uniqueVideos = Array.from(new Map(videos.map(v => [v.mediaId, v])).values());

    res.status(200).json(uniqueVideos);
  } catch (error) {
    console.error('Error scraping videos:', error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
}
