// Simple file downloader hook used by FileListItem
import { useState, useEffect, useCallback } from 'react';
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Hook to manage downloading a remote file and exposing its local URI.
 * It stores the downloaded path in AsyncStorage so subsequent calls are fast.
 */
export const useFileDownloader = (fileName: string, remoteUrl: string) => {
  const [downloaded, setDownloaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localUri, setLocalUri] = useState<string | null>(null);

  const storageKey = `downloaded-${fileName}`;

  const download = useCallback(async () => {
    setLoading(true);
    try {
      // Check if we already have a saved URI
      const saved = await AsyncStorage.getItem(storageKey);
      if (saved) {
        setLocalUri(saved);
        setDownloaded(true);
        setLoading(false);
        return;
      }
      const downloadRes = await FileSystem.downloadAsync(remoteUrl, FileSystem.documentDirectory + fileName);
      await AsyncStorage.setItem(storageKey, downloadRes.uri);
      setLocalUri(downloadRes.uri);
      setDownloaded(true);
    } catch (e) {
      console.warn('Download failed', e);
    } finally {
      setLoading(false);
    }
  }, [fileName, remoteUrl]);

  const remove = useCallback(async () => {
    if (localUri) {
      try {
        await FileSystem.deleteAsync(localUri, { idempotent: true });
      } catch (e) { }
    }
    await AsyncStorage.removeItem(storageKey);
    setDownloaded(false);
    setLocalUri(null);
  }, [localUri, storageKey]);

  // Auto‑start download when component mounts if not already downloaded
  useEffect(() => {
    if (!downloaded) {
      download();
    }
  }, [download, downloaded]);

  return { downloaded, loading, download, remove, localUri };
};

