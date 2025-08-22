// components/VideoPlayer.tsx
import { LocalVideo } from '@/hooks/useLocalVideos';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Import the VlCPlayerView from the correct path
import { VlCPlayerView } from 'react-native-vlc-media-player';

interface VideoPlayerProps {
  video: LocalVideo;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  const playerRef = useRef<any>(null);
  const router = useRouter();
  
  // Video state
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Format the source URI for VLC
  const sourceUri = React.useMemo(() => {
    // VLC on Android requires content:// or file:/// URIs
    if (Platform.OS === 'android' && video.uri.startsWith('file://') && !video.uri.startsWith('file:///')) {
      // Convert file:// to file:///
      return video.uri.replace('file://', 'file:///');
    }
    return video.uri;
  }, [video.uri]);

  // Handle back button press
  const handleBack = () => {
    router.back();
  };

  // Fallback timer for loading
  useEffect(() => {
    // Set a timeout to clear the loading state after a delay
    const fallbackTimer = setTimeout(() => {
      if (isLoading) {
        console.log('Fallback timer triggered - forcing loading to false');
        setIsLoading(false);
      }
    }, 8000);
    
    return () => clearTimeout(fallbackTimer);
  }, [isLoading]);

  // Handle video events
  const handleLoaded = () => {
    setIsLoading(false);
    console.log('Video loaded');
  };

  const handleError = (e: any) => {
    console.error('Video error:', e);
    setError(`Error playing video: ${e?.message || 'Unknown error'}`);
    setIsLoading(false);
  };

  const handlePlaying = () => {
    setIsLoading(false);
  };

  const handlePaused = () => {
    // Player paused
  };

  const handleEnded = () => {
    // Playback ended
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden animated />

      {/* Back button */}
      <TouchableOpacity 
        onPress={handleBack} 
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>

      {/* Video Player */}
      <View style={styles.videoContainer}>
        <VlCPlayerView
          ref={playerRef}
          style={styles.video}
          videoAspectRatio="16:9"
          url={sourceUri}
          autoplay={false}
          showTitle={false}
          showBack={false}
          showFullscreenBtn={true}
          onError={handleError}
          onStarted={handleLoaded}
          onPlaying={handlePlaying}
          onPaused={handlePaused}
          onEnd={handleEnded}
        />
      </View>

      {/* Loading Indicator */}
      {isLoading && !error && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading video...</Text>
        </View>
      )}
      
      {/* Error Display */}
      {error && (
        <View style={styles.errorOverlay}>
          <Ionicons name="alert-circle" size={40} color="#FF3B30" />
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.debugText}>
            {`File: ${video.uri}\nFormat: ${video.uri.split('.').pop()}`}
          </Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={handleBack}
          >
            <Text style={styles.retryButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  errorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    padding: 20,
  },
  errorText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  debugText: {
    color: '#999',
    fontSize: 14,
    marginTop: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
    zIndex: 10,
  },
  videoContainer: {
    flex: 1,
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  loadingText: {
    color: 'white',
    marginTop: 16,
    fontSize: 16,
  },
});