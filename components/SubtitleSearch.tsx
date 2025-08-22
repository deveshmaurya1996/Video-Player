// components/SubtitleSearch.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface SubtitleSearchResult {
  id: string;
  name: string;
  language: string;
  downloadUrl: string;
}

interface SubtitleSearchProps {
  visible: boolean;
  onClose: () => void;
  videoTitle: string;
  onDownload: (url: string, language: string) => Promise<void>;
}

export const SubtitleSearch: React.FC<SubtitleSearchProps> = ({
  visible,
  onClose,
  videoTitle,
  onDownload,
}) => {
  const [searchQuery, setSearchQuery] = useState(videoTitle);
  const [results, setResults] = useState<SubtitleSearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const searchSubtitles = async () => {
    setLoading(true);
    try {
      // Example API call - replace with actual subtitle API
      const response = await fetch(
        `https://api.opensubtitles.com/api/v1/subtitles?query=${encodeURIComponent(searchQuery)}`
      );
      const data = await response.json();
      
      // Transform data to match our interface
      const subtitles: SubtitleSearchResult[] = data.data.map((item: any) => ({
        id: item.id,
        name: item.attributes.release,
        language: item.attributes.language,
        downloadUrl: item.attributes.url,
      }));
      
      setResults(subtitles);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (subtitle: SubtitleSearchResult) => {
    try {
      await onDownload(subtitle.downloadUrl, subtitle.language);
      onClose();
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Search Subtitles</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search for subtitles..."
              placeholderTextColor="#666"
              onSubmitEditing={searchSubtitles}
            />
            <TouchableOpacity style={styles.searchButton} onPress={searchSubtitles}>
              <Ionicons name="search" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
          ) : (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.resultItem}
                  onPress={() => handleDownload(item)}
                >
                  <View>
                  <Text style={styles.resultName}>{item.name}</Text>
                    <Text style={styles.resultLanguage}>
                      Language: {item.language.toUpperCase()}
                    </Text>
                  </View>
                  <Ionicons name="download" size={24} color="#007AFF" />
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <Text style={styles.emptyText}>
                  {searchQuery ? 'No results found' : 'Enter a search term'}
                </Text>
              }
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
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
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    color: 'white',
    paddingHorizontal: 16,
    fontSize: 16,
    height: 48,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    marginTop: 50,
  },
  resultItem: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultName: {
    color: 'white',
    fontSize: 16,
    marginBottom: 4,
  },
  resultLanguage: {
    color: '#999',
    fontSize: 14,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});