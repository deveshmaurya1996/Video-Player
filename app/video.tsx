// screens/VideoPlayerScreen.tsx
import { VideoPlayer } from '@/components/VideoPlayer';
import { LocalVideo } from '@/hooks/useLocalVideos';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';

export default function VideoPlayerScreen() {
  const params = useLocalSearchParams();
  const videoJson = params.video as string;
  
  // Parse the video data from JSON
  let video: LocalVideo;
  try {
    video = JSON.parse(videoJson);
  } catch (error) {
    console.error('Failed to parse video data:', error);
    return null;
  }
  
  if (!video) {
    return null;
  }
  
  return <VideoPlayer video={video} />;
}