declare module 'react-native-vlc-media-player/VLCPlayer' {
  import { Component } from 'react';
  import { ViewProps } from 'react-native';

  interface VLCPlayerProps extends ViewProps {
    source: {
      uri: string;
      initType?: number;
      hwDecoderEnabled?: number;
      localFile?: boolean;
      autoplay?: boolean;
      initOptions?: string[];
    };
    paused?: boolean;
    seek?: number;
    rate?: number;
    volume?: number;
    muted?: boolean;
    fullscreen?: boolean;
    type?: number;
    style?: any;
    resizeMode?: string;
    autoAspectRatio?: boolean;
    currentTime?: number;
    
    onPlaying?: (event: any) => void;
    onProgress?: (event: any) => void;
    onEnd?: (event: any) => void;
    onStopped?: (event: any) => void;
    onBuffering?: (event: any) => void;
    onLoad?: (event: any) => void;
    onLoadStart?: (event: any) => void;
    onError?: (event: any) => void;
    onPaused?: (event: any) => void;
    onOpen?: (event: any) => void;
  }

  export default class VLCPlayer extends Component<VLCPlayerProps> {
    seek(time: number): void;
    resume(): void;
    pause(): void;
    play(): void;
    snapshot(path: string): void;
  }
}
