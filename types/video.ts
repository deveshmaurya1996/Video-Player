export interface VideoItem {
  id: string;
  title: string;
  uri: string;
  thumbnail?: string;
  duration?: number;
}

export interface SubtitleStyle {
  fontName: string;
  fontSize: number;
  primaryColor: string;
  secondaryColor: string;
  outlineColor: string;
  backColor: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikeOut: boolean;
  scaleX: number;
  scaleY: number;
  spacing: number;
  angle: number;
  borderStyle: number;
  outline: number;
  shadow: number;
  alignment: number;
  marginL: number;
  marginR: number;
  marginV: number;
  encoding: number;
}

export interface SubtitleEvent {
  layer: number;
  start: number;
  end: number;
  style: string;
  name: string;
  marginL: number;
  marginR: number;
  marginV: number;
  effect: string;
  text: string;
}

export interface ParsedSubtitle {
  scriptInfo: Record<string, string>;
  v4Styles: SubtitleStyle[];
  events: SubtitleEvent[];
}

export interface VideoPlayerState {
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  isFullscreen: boolean;
  showControls: boolean;
  showSubtitles: boolean;
  playbackRate: number;
}
