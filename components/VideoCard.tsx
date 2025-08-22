import { LocalVideo } from '@/hooks/useLocalVideos';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VLCPlayer from 'react-native-vlc-media-player/VLCPlayer';

interface VideoCardProps {
  video: LocalVideo;
  onPress: (video: LocalVideo) => void;
  onAddSubtitle: (video: LocalVideo) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onPress, onAddSubtitle }) => {
  const formatDuration = (duration: number): string => {
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const hasSubtitles = video.subtitleFiles.length > 0 || video.embeddedSubtitles.length > 0;
  const videoQuality = video.width && video.height ? 
    (video.height >= 1080 ? '1080p' : 
     video.height >= 720 ? '720p' : 
     video.height >= 480 ? '480p' : '360p') : 
    'Unknown';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(video)}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.thumbnailContainer}>
          <VLCPlayer
            source={{ uri: video.uri }}
            style={styles.thumbnail}
            paused={true}
            autoAspectRatio={true}
            currentTime={1.0} // Position at 1 second for thumbnail
          />
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{formatDuration(video.duration)}</Text>
          </View>
          
          {hasSubtitles && (
            <View style={styles.subtitleBadge}>
              <Ionicons name="text" size={12} color="white" />
            </View>
          )}
          
          <View style={styles.qualityBadge}>
            <Text style={styles.qualityText}>{videoQuality}</Text>
          </View>
        </View>
        
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {video.title}
          </Text>
          
          <View style={styles.detailsRow}>
            <Text style={styles.dateText}>
              {new Date(video.creationTime).toLocaleDateString()}
            </Text>
            
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => onAddSubtitle(video)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="add-circle" size={20} color="#34C759" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    height: 90,
  },
  thumbnailContainer: {
    width: 160,
    height: '100%',
    position: 'relative',
    backgroundColor: '#2a2a2a',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: '#333',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  subtitleBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    padding: 4,
    borderRadius: 4,
  },
  qualityBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  qualityText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  infoContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#999999',
  },
  addButton: {
    padding: 3,
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
    borderRadius: 10,
  },
});
