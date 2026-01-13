import React, { useEffect, useRef } from 'react';
import ReactPlayerLoader from '@brightcove/react-player-loader';

interface VideoPlayerProps {
  mediaId: string;
  poster?: string;
  autoplay?: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ mediaId, poster, autoplay = true }) => {
  const playerRef = useRef<any>(null);

  const onSuccess = (success: any) => {
    // The player object is available here
    const player = success.ref;
    playerRef.current = player;
    
    // Enable quality selection plugin if available or configure tech order
    // Note: Brightcove's default player usually includes a quality selector (gear icon) 
    // if multiple renditions are available and the player is configured for it.
    // We can try to force HLS usage which supports quality switching.
  };

  return (
    <div className="video-player-container w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg relative">
       <ReactPlayerLoader
          accountId="3588749423001"
          playerId="default"
          embedId="default"
          videoId={mediaId}
          onSuccess={onSuccess}
          attrs={{
            className: 'video-js vjs-big-play-centered w-full h-full',
            controls: true,
            autoplay: autoplay,
            playsinline: true,
            poster: poster,
          }}
          // Ensure we load the player with the correct options
          options={{
             html5: {
               hls: {
                 overrideNative: true, // Use Video.js HLS implementation usually allows more control
                 enableLowInitialPlaylist: true, // Helps with faster startup / reduced buffer
               },
               nativeAudioTracks: false,
               nativeVideoTracks: false, 
             }
          }}
        />
    </div>
  );
};

export default VideoPlayer;

