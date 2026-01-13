declare module '@brightcove/react-player-loader' {
  import * as React from 'react';

  interface ReactPlayerLoaderProps {
    accountId: string;
    playerId?: string;
    embedId?: string;
    videoId?: string;
    catalogSearch?: any;
    catalogSequence?: any;
    playlistId?: string;
    playlistVideoId?: string;
    onSuccess?: (success: { ref: any; type: string }) => void;
    onFailure?: (error: any) => void;
    baseUrl?: string;
    attrs?: React.HTMLAttributes<HTMLDivElement> & { [key: string]: any };
    options?: any;
    embedOptions?: any;
  }

  const ReactPlayerLoader: React.FC<ReactPlayerLoaderProps>;

  export default ReactPlayerLoader;
}

