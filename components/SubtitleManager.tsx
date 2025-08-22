// components/SubtitleManager.tsx (update)
import { SubtitleFile } from '@/hooks/useLocalVideos';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface SubtitleManagerProps {
  visible: boolean;
  onClose: () => void;
  subtitleFiles: SubtitleFile[];
  selectedSubtitle: SubtitleFile | null;
  onSelectSubtitle: (subtitle: SubtitleFile | null) => void;
  onAddLocal: () => void;
  onAddFromUrl: (url: string) => Promise<void>;
  onOpenSearch?: () => void;
}

export const SubtitleManager: React.FC<SubtitleManagerProps> = ({
  visible,
  onClose,
  subtitleFiles,
  selectedSubtitle,
  onSelectSubtitle,
  onAddLocal,
  onAddFromUrl,
  onOpenSearch,
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddFromUrl = async () => {
    if (!urlInput.trim()) {
      Alert.alert('Error', 'Please enter a valid URL');
      return;
    }

    // Validate that it's an ASS file
    const isAssFile = urlInput.toLowerCase().endsWith('.ass') || 
                      urlInput.toLowerCase().endsWith('.ssa');
    
    if (!isAssFile) {
      Alert.alert('Error', 'Please provide a valid .ass or .ssa subtitle file URL');
      return;
    }

    setIsLoading(true);
    try {
      await onAddFromUrl(urlInput);
      setUrlInput('');
      Alert.alert('Success', 'ASS subtitle downloaded successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to download subtitle');
    } finally {
      setIsLoading(false);
    }
  };

  const getSubtitleIcon = (format: string) => {
    switch (format.toLowerCase()) {
      case 'ass':
      case 'ssa':
        return 'color-palette';
      case 'srt':
        return 'document-text';
      case 'vtt':
        return 'code-slash';
      default:
        return 'document';
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Manage Subtitles</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* URL Input */}
          <View style={styles.urlSection}>
            <TextInput
              style={styles.urlInput}
              placeholder="Enter .ass subtitle URL..."
              placeholderTextColor="#666"
              value={urlInput}
              onChangeText={setUrlInput}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={styles.urlButton}
              onPress={handleAddFromUrl}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Ionicons name="cloud-download" size={24} color="white" />
              )}
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={onAddLocal}>
              <Ionicons name="folder-open" size={24} color="white" />
              <Text style={styles.actionButtonText}>Add Local .ASS</Text>
            </TouchableOpacity>

            {onOpenSearch && (
              <TouchableOpacity 
                style={styles.actionButton} 
                onPress={() => {
                  onClose();
                  onOpenSearch();
                }}
              >
                <Ionicons name="search" size={24} color="white" />
                <Text style={styles.actionButtonText}>Search Online</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Subtitle List */}
          <ScrollView style={styles.list}>
            {/* No Subtitles Option */}
            <TouchableOpacity
              style={[styles.item, !selectedSubtitle && styles.selectedItem]}
              onPress={() => onSelectSubtitle(null)}
            >
              <Ionicons name="close-circle" size={20} color={!selectedSubtitle ? "white" : "#999"} />
              <Text style={[styles.itemText, !selectedSubtitle && styles.selectedText]}>
                No Subtitles
              </Text>
            </TouchableOpacity>

            {/* Subtitle Files */}
            {subtitleFiles.map((subtitle) => {
              const isSelected = selectedSubtitle?.id === subtitle.id;
              const isAssFormat = subtitle.format.toLowerCase() === 'ass' || 
                                subtitle.format.toLowerCase() === 'ssa';
              
              return (
                <TouchableOpacity
                  key={subtitle.id}
                  style={[styles.item, isSelected && styles.selectedItem]}
                  onPress={() => onSelectSubtitle(subtitle)}
                  >
                    <Ionicons 
                      name={getSubtitleIcon(subtitle.format)} 
                      size={20} 
                      color={isSelected ? "white" : "#999"} 
                    />
                    <View style={styles.itemContent}>
                      <Text style={[styles.itemText, isSelected && styles.selectedText]}>
                        {subtitle.name}
                      </Text>
                      <View style={styles.itemDetails}>
                        <Text style={[styles.itemSubtext, isSelected && styles.selectedSubtext]}>
                          {subtitle.format.toUpperCase()}
                        </Text>
                        {isAssFormat && (
                          <View style={styles.assBadge}>
                            <Text style={styles.assBadgeText}>Styled</Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  };
  
  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      backgroundColor: '#1a1a1a',
      borderRadius: 16,
      width: '90%',
      maxHeight: '80%',
      padding: 20,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
    },
    urlSection: {
      flexDirection: 'row',
      marginBottom: 16,
      borderRadius: 8,
      overflow: 'hidden',
    },
    urlInput: {
      flex: 1,
      backgroundColor: '#2a2a2a',
      color: 'white',
      paddingHorizontal: 16,
      fontSize: 16,
      height: 48,
    },
    urlButton: {
      backgroundColor: '#007AFF',
      width: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    actionButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 16,
      gap: 12,
    },
    actionButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#2a2a2a',
      padding: 12,
      borderRadius: 8,
      gap: 8,
    },
    actionButtonText: {
      color: 'white',
      fontSize: 14,
      fontWeight: '600',
    },
    list: {
      maxHeight: 300,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#2a2a2a',
      padding: 16,
      borderRadius: 8,
      marginBottom: 8,
      gap: 12,
    },
    selectedItem: {
      backgroundColor: '#007AFF',
    },
    itemContent: {
      flex: 1,
    },
    itemText: {
      color: '#999',
      fontSize: 16,
      fontWeight: '500',
    },
    selectedText: {
      color: 'white',
    },
    itemDetails: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      gap: 8,
    },
    itemSubtext: {
      color: '#666',
      fontSize: 12,
    },
    selectedSubtext: {
      color: '#ccc',
    },
    assBadge: {
      backgroundColor: '#ff6b6b',
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 10,
    },
    assBadgeText: {
      color: 'white',
      fontSize: 10,
      fontWeight: 'bold',
    },
  });