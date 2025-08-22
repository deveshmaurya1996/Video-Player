// components/SubtitleDisplay.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SubtitleDisplayProps {
  text: string;
  visible: boolean;
}

export const SubtitleDisplay: React.FC<SubtitleDisplayProps> = ({ text, visible }) => {
  if (!visible || !text) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    textShadowColor: 'black',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});