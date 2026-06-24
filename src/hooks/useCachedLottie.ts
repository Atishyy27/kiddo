import { useState, useEffect } from 'react';
import * as FileSystem from 'expo-file-system';

// Simple hash function for URL to filename conversion
const getFilenameFromUrl = (url: string) => {
  const ext = url.split('.').pop() || 'json';
  const hash = url.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  return `${hash}.${ext}`;
};

export const useCachedLottie = (url: string) => {
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const cacheLottie = async () => {
      try {
        const filename = getFilenameFromUrl(url);
        const fileUri = `${FileSystem.cacheDirectory}lottie_${filename}`;
        
        const fileInfo = await FileSystem.getInfoAsync(fileUri);
        
        if (fileInfo.exists) {
          if (isMounted) setLocalUri(fileUri);
        } else {
          const downloadResult = await FileSystem.downloadAsync(url, fileUri);
          if (isMounted) setLocalUri(downloadResult.uri);
        }
      } catch (err) {
        if (isMounted) setError(err as Error);
      }
    };

    cacheLottie();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { localUri, error };
};
