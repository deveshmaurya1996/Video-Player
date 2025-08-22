// components/VideoControls.tsx
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VideoControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onSkipForward: () => void;
  onSkipBackward: () => void;
}

export const VideoControls: React.FC<VideoControlsProps> = ({
  isPlaying,
  currentTime,
  duration,
  onPlayPause,
  onSeek,
  onSkipForward,
  onSkipBackward,
}) => {
    const formatTime = (millis: number) => {
        const totalSeconds = Math.floor(millis / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
      };
    
      return (
        <View style={styles.container}>
          <View style={styles.progressContainer}>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={duration}
              value={currentTime}
              onSlidingComplete={onSeek}
              minimumTrackTintColor="#007AFF"
              maximumTrackTintColor="rgba(255,255,255,0.3)"
              thumbTintColor="#007AFF"
            />
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
          
          <View style={styles.controlButtons}>
            <TouchableOpacity onPress={onSkipBackward} style={styles.controlButton}>
              <Ionicons name="play-back" size={30} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={onPlayPause} style={styles.playButton}>
              <Ionicons name={isPlaying ? "pause" : "play"} size={40} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={onSkipForward} style={styles.controlButton}>
              <Ionicons name="play-forward" size={30} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      );
    };
    
    const styles = StyleSheet.create({
      container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 20,
      },
      progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
      },
      slider: {
        flex: 1,
        height: 40,
        marginHorizontal: 10,
      },
      timeText: {
        color: 'white',
        fontSize: 12,
        minWidth: 45,
      },
      controlButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      },
      controlButton: {
        padding: 10,
        marginHorizontal: 20,
      },
      playButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 40,
        padding: 15,
        marginHorizontal: 20,
      },
    });