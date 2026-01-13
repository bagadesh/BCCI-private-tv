import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Video } from '@/types/video';
import VideoPlayer from '@/components/VideoPlayer';
import { Play, Clock, Calendar, Eye, Layers } from 'lucide-react';
import Head from 'next/head';

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get('/api/videos');
        const data = response.data;
        setVideos(data);
        if (data.length > 0) {
          setActiveVideo(data[0]);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load videos.');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const handleVideoClick = (video: Video) => {
    setActiveVideo(video);
    // Scroll to top on mobile to see the player
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = useMemo(() => {
    const cats = new Set(videos.map(v => v.category || 'Other'));
    return ['All', ...Array.from(cats)];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'All') return videos;
    return videos.filter(v => (v.category || 'Other') === selectedCategory);
  }, [videos, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500 selection:text-white">
      <Head>
        <title>BCCI Highlights</title>
        <meta name="description" content="Watch latest BCCI cricket highlights" />
      </Head>

      <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Play className="w-5 h-5 text-white fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight">BCCI Highlights</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-400 py-12 bg-red-900/10 rounded-xl border border-red-900/50">
            <p>{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {activeVideo && (
                <div className="space-y-4">
                  <div className="rounded-xl overflow-hidden shadow-2xl shadow-blue-900/20 border border-gray-800 bg-black">
                     <VideoPlayer 
                       mediaId={activeVideo.mediaId} 
                       poster={activeVideo.thumbnail}
                     />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-600/20 text-blue-400 text-xs px-2 py-0.5 rounded font-medium border border-blue-600/20">
                        {activeVideo.category || 'Video'}
                      </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold leading-tight text-gray-100">
                      {activeVideo.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      {activeVideo.date && (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{activeVideo.date}</span>
                        </div>
                      )}
                      {activeVideo.duration && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          <span>{activeVideo.duration}</span>
                        </div>
                      )}
                      {activeVideo.views && (
                        <div className="flex items-center gap-1.5">
                          <Eye className="w-4 h-4" />
                          <span>{activeVideo.views}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar List */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
                    <span className="w-1 h-6 bg-blue-500 rounded-full inline-block"></span>
                    Latest Videos
                  </h2>
                </div>

                {/* Categories Tabs */}
                <div className="flex flex-wrap gap-2 pb-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                        selectedCategory === cat 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 max-h-[calc(100vh-16rem)] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredVideos.map((video) => (
                    <button
                      key={video.id}
                      onClick={() => handleVideoClick(video)}
                      className={`w-full group flex gap-4 p-3 rounded-xl transition-all duration-200 text-left border ${
                        activeVideo?.id === video.id
                          ? 'bg-blue-600/10 border-blue-600/50 ring-1 ring-blue-600/50'
                          : 'bg-gray-800/50 border-gray-800 hover:bg-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="relative w-32 flex-shrink-0 aspect-video rounded-lg overflow-hidden bg-gray-900">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                        {activeVideo?.id === video.id && (
                           <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                              <div className="bg-blue-600 p-1.5 rounded-full animate-pulse">
                                <Play className="w-3 h-3 text-white fill-current" />
                              </div>
                           </div>
                        )}
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[10px] font-medium rounded">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0 py-1">
                        <h3 className={`text-sm font-medium line-clamp-2 mb-1.5 ${
                          activeVideo?.id === video.id ? 'text-blue-400' : 'text-gray-200 group-hover:text-blue-400'
                        }`}>
                          {video.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                           <span>{video.date}</span>
                           <span className="hidden sm:inline">•</span>
                           <span className="truncate max-w-[80px]">{video.category || 'Other'}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
