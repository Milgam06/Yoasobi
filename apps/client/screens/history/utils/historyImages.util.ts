import { supabaseStorage } from '@/libs/supabase.lib';

export const historyBucketId = process.env.EXPO_PUBLIC_SUPABASE_HISTORY_BUCKET_ID;

export const removeHistoryImages = async (paths: string[]) => {
  if (!historyBucketId || !paths.length) {
    return;
  }

  try {
    const { error } = await supabaseStorage.from(historyBucketId).remove(paths);
    if (error) {
      console.error('산책 사진 정리에 실패했어요.');
    }
  } catch {
    console.error('산책 사진 정리에 실패했어요.');
  }
};

export const getHistoryImageUrls = async (imagePaths: string[]) => {
  if (!imagePaths.length || !historyBucketId) {
    return [];
  }

  try {
    const { data, error } = await supabaseStorage.from(historyBucketId).createSignedUrls(imagePaths, 3600);
    if (error || !data) {
      return [];
    }

    const signedImageUrls = imagePaths.map((image) => {
      const foundImages = data.find(({ path }) => path === image);
      return foundImages?.signedUrl;
    });

    const validImageUrls = signedImageUrls.flatMap((url) => (url ? [url] : []));

    return validImageUrls;
  } catch {
    return [];
  }
};
