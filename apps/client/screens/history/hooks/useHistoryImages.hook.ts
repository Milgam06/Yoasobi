import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { getHistoryImageUrls } from '../utils';

export const useHistoryImages = (sourceImages: string[]) => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);

  const handleFocus = useCallback(() => {
    const request: { active: boolean; timer?: NodeJS.Timeout } = { active: true };

    const refreshImages = async () => {
      const signedImageUrls = await getHistoryImageUrls(sourceImages);
      if (!request.active) {
        return;
      }
      setImageUrls(signedImageUrls);
      if (sourceImages.length) {
        request.timer = setTimeout(refreshImages, 55 * 60_000);
      }
    };

    refreshImages();

    return () => {
      request.active = false;
      clearTimeout(request.timer);
    };
  }, [sourceImages]);

  useFocusEffect(handleFocus);

  return imageUrls;
};
