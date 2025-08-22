import { LocalVideo, useLocalVideos } from '@/hooks/useLocalVideos';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VideoCard } from './VideoCard';

export const LocalVideoList: React.FC = () => {
  const router = useRouter();
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const {
    videos,
    filteredVideos,
    loading,
    refreshing,
    searchQuery,
    setSearchQuery,
    handleRefresh,
    handleAddSubtitle
  } = useLocalVideos();

  const handleVideoSelect = (video: LocalVideo) => {
    router.push({
      pathname: '/video',
      params: {
        video: JSON.stringify(video)
      }
    });
  };

  const renderVideoItem = ({ item }: { item: LocalVideo }) => (
    <VideoCard 
      video={item} 
      onPress={handleVideoSelect} 
      onAddSubtitle={handleAddSubtitle}
    />
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Scanning for local videos...</Text>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Videos</Text>
        <TouchableOpacity
          style={styles.searchIconButton}
          onPress={() => {
            setIsSearchVisible(!isSearchVisible);
            if (isSearchVisible) {
              setSearchQuery('');
            }
          }}
        >
          <Ionicons 
            name={isSearchVisible ? "close" : "search"} 
            size={24} 
            color="#ffffff" 
          />
        </TouchableOpacity>
      </View>

      {isSearchVisible && (
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search videos..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
              autoFocus={true}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                style={styles.clearSearchButton}
                onPress={() => setSearchQuery('')}
              >
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
      
      <FlatList
        data={searchQuery.trim() !== '' ? filteredVideos : videos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        initialNumToRender={8}
        maxToRenderPerBatch={10}
        windowSize={5}
        ListEmptyComponent={
          searchQuery.trim() !== '' ? (
            <View style={styles.noSearchResultsContainer}>
              <Ionicons name="search-outline" size={48} color="#999" />
              <Text style={styles.noSearchResultsText}>
                No videos match your search
              </Text>
            </View>
          ) : (
          <View style={styles.emptyContainer}>
          <Ionicons name="videocam-outline" size={64} color="#999" />
          <Text style={styles.emptyTitle}>No Local Videos Found</Text>
          <Text style={styles.emptyDescription}>
            Make sure you have video files in your device&apos;s media library.
          </Text>
          <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
            <Text style={styles.refreshButtonText}>Refresh</Text>
          </TouchableOpacity>
        </View>)
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  searchIconButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#333333',
  },
  searchContainer: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#333333',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    paddingVertical: 4,
  },
  clearSearchButton: {
    padding: 4,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#cccccc',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  refreshButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  noSearchResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  noSearchResultsText: {
    fontSize: 16,
    color: '#cccccc',
    marginTop: 16,
    textAlign: 'center',
  },
});