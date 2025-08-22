// hooks/useLocalVideos.ts
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export interface LocalVideo {
  id: string;
  title: string;
  uri: string;
  duration: number;
  size: number;
  width?: number;
  height?: number;
  creationTime: number;
  subtitleFiles: SubtitleFile[];
  embeddedSubtitles: SubtitleFile[];
}

export interface SubtitleFile {
  id: string;
  name: string;
  uri: string;
  language: string;
  format: 'ass' | 'srt' | 'vtt';
  isEmbedded: false;
}

export interface EmbeddedSubtitle {
  id: string;
  language: string;
  title: string;
  trackIndex: number; 
  isDefault: boolean;
  isEmbedded: true;
}

export type SubtitleTrack = SubtitleFile | EmbeddedSubtitle;

const SUBTITLE_EXTENSIONS = ['.ass', '.srt', '.vtt', '.sub'];
const SUBTITLE_DIR = FileSystem.documentDirectory + 'Subtitles/';

export function useLocalVideos() {
  const [videos, setVideos] = useState<LocalVideo[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<LocalVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  const getSubtitleFormat = (filename: string): 'ass' | 'srt' | 'vtt' => {
    const ext = filename.toLowerCase().split('.').pop();
    return (ext === 'ass' || ext === 'srt' || ext === 'vtt') ? ext : 'srt';
  };

  const extractLanguageFromFilename = (filename: string): string => {
    const match = filename.match(/\.([a-z]{2,3})\.(ass|srt|vtt)$/i);
    return match ? match[1] : 'en';
  };

  const ensureSubtitleDir = async () => {
    const dirInfo = await FileSystem.getInfoAsync(SUBTITLE_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(SUBTITLE_DIR, { intermediates: true });
    }
  };

  const findSubtitleFiles = useCallback(async (videoUri: string): Promise<SubtitleFile[]> => {
    try {
      await ensureSubtitleDir();
      const videoName = videoUri.split('/').pop()?.split('.')[0] || '';
      const files = await FileSystem.readDirectoryAsync(SUBTITLE_DIR);
      
      return files
        .filter(file => file.startsWith(videoName) && SUBTITLE_EXTENSIONS.some(ext => file.endsWith(ext)))
        .map(file => ({
          id: file,
          name: file,
          uri: SUBTITLE_DIR + file,
          language: extractLanguageFromFilename(file),
          format: getSubtitleFormat(file),
          isEmbedded: false,
        }));
    } catch {
      return [];
    }
  }, []);

  const loadLocalVideos = useCallback(async () => {
    try {
      setLoading(true);
      
      if (permissionResponse?.status !== 'granted') {
        const { status } = await requestPermission();
        if (status !== 'granted') {
          throw new Error('Media library permission denied');
        }
      }
      
      const media = await MediaLibrary.getAssetsAsync({
        mediaType: MediaLibrary.MediaType.video,
        first: 1000,
        sortBy: [MediaLibrary.SortBy.creationTime],
      });
      
      const localVideos = await Promise.all(
        media.assets
          .filter(asset => asset.duration && asset.duration > 0)
          .map(async (asset) => ({
            id: asset.id,
            title: asset.filename || 'Unknown Video',
            uri: asset.uri,
            duration: asset.duration * 1000,
            size: 0,
            width: asset.width,
            height: asset.height,
            creationTime: asset.creationTime || Date.now(),
            subtitleFiles: await findSubtitleFiles(asset.uri),
            embeddedSubtitles: [],
          }))
      );

      setVideos(localVideos);
      setFilteredVideos(localVideos);
    } catch (error) {
      Alert.alert('Error', 'Failed to load local videos. Please check permissions.');
    } finally {
      setLoading(false);
    }
  }, [permissionResponse, requestPermission, findSubtitleFiles]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadLocalVideos();
    setRefreshing(false);
  }, [loadLocalVideos]);

  const addSubtitleFile = useCallback(async (videoUri: string, subtitleUri: string): Promise<SubtitleFile | null> => {
    try {
      await ensureSubtitleDir();
      
      const videoName = videoUri.split('/').pop()?.split('.')[0] || '';
      const subtitleExt = subtitleUri.split('.').pop() || '';
      
      if (!SUBTITLE_EXTENSIONS.includes('.' + subtitleExt)) {
        throw new Error('Invalid subtitle file format');
      }

      const newSubtitlePath = `${SUBTITLE_DIR}${videoName}.${subtitleExt}`;
      await FileSystem.copyAsync({ from: subtitleUri, to: newSubtitlePath });

      const newSubtitle: SubtitleFile = {
        id: newSubtitlePath,
        name: `${videoName}.${subtitleExt}`,
        uri: newSubtitlePath,
        language: extractLanguageFromFilename(`${videoName}.${subtitleExt}`),
        format: getSubtitleFormat(subtitleExt),
        isEmbedded: false,
      };

      setVideos(prev => prev.map(video => 
        video.uri === videoUri 
          ? { ...video, subtitleFiles: [...video.subtitleFiles, newSubtitle] }
          : video
      ));

      return newSubtitle;
    } catch (error) {
      console.error('Error adding subtitle:', error);
      return null;
    }
  }, []);

  const addSubtitleFromUrl = useCallback(async (
    videoUri: string, 
    subtitleUrl: string, 
    language: string = 'en'
  ): Promise<SubtitleFile | null> => {
    try {
      await ensureSubtitleDir();
      
      const videoName = videoUri.split('/').pop()?.split('.')[0] || '';
      const ext = subtitleUrl.split('.').pop()?.toLowerCase() || 'srt';
      
      if (!['ass', 'srt', 'vtt'].includes(ext)) {
        throw new Error('Invalid subtitle format');
      }

      const response = await fetch(subtitleUrl);
      if (!response.ok) throw new Error(`Failed to download: ${response.status}`);
      
      const content = await response.text();
      const filePath = `${SUBTITLE_DIR}${videoName}.${language}.${ext}`;
      
      await FileSystem.writeAsStringAsync(filePath, content);
      
      const newSubtitle: SubtitleFile = {
        id: filePath,
        name: `${videoName}.${language}.${ext}`,
        uri: filePath,
        language,
        format: ext as 'ass' | 'srt' | 'vtt',
        isEmbedded: false,
      };

      setVideos(prev => prev.map(video => 
        video.uri === videoUri 
          ? { ...video, subtitleFiles: [...video.subtitleFiles, newSubtitle] }
          : video
      ));

      return newSubtitle;
    } catch (error) {
      console.error('Error downloading subtitle:', error);
      return null;
    }
  }, []);

  const handleAddSubtitle = useCallback(async (video: LocalVideo): Promise<SubtitleFile | null> => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/plain', 'application/x-subrip', 'text/x-ass'],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return null;

      const subtitleFile = result.assets[0];
      if (!subtitleFile) return null;

      return await addSubtitleFile(video.uri, subtitleFile.uri);
    } catch (error) {
      Alert.alert('Error', 'Failed to add subtitle file.');
      return null;
    }
  }, [addSubtitleFile]);

  // Search filter effect
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredVideos(videos);
    } else {
      const filtered = videos.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredVideos(filtered);
    }
  }, [searchQuery, videos]);

  useEffect(() => {
    loadLocalVideos();
  }, [loadLocalVideos]);

  return {
    videos,
    filteredVideos,
    loading,
    refreshing,
    searchQuery,
    setSearchQuery,
    loadLocalVideos,
    handleRefresh,
    addSubtitleFile,
    addSubtitleFromUrl,
    handleAddSubtitle,
    hasPermission: permissionResponse?.status === 'granted',
  };
}