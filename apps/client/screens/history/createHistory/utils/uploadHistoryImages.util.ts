import { supabaseStorage } from '@/libs/supabase.lib';
import { randomUUID } from 'expo-crypto';
import { File } from 'expo-file-system';
import { ImagePickerAsset } from 'expo-image-picker';
import { historyBucketId, removeHistoryImages } from '../../utils';

export const uploadHistoryImages = async ({
  images,
  userId,
  yoasobiId,
}: {
  images: ImagePickerAsset[];
  userId: string;
  yoasobiId: string;
}) => {
  if (!images.length) {
    return [];
  }

  if (!historyBucketId) {
    throw new Error('사진 저장소 설정 후 사진을 첨부할 수 있어요. 사진을 제거하면 기록을 저장할 수 있어요.');
  }

  const bucket = supabaseStorage.from(historyBucketId);
  const imageStoragePaths = images.map(() => `${userId}/${yoasobiId}/${randomUUID()}`);
  const results = await Promise.allSettled(
    images.map(async (image, index) => {
      const body = image.file ? await image.file.arrayBuffer() : await new File(image.uri).arrayBuffer();

      const { error } = await bucket.upload(imageStoragePaths[index], body, {
        contentType: image.mimeType ?? 'application/octet-stream',
        upsert: false,
      });
      if (error) {
        throw error;
      }
    }),
  );

  const hasRejected = results.some(({ status }) => status === 'rejected');
  if (hasRejected) {
    await removeHistoryImages(imageStoragePaths);
    throw new Error('사진 업로드에 실패했어요. 잠시 후 다시 시도해주세요.');
  }

  return imageStoragePaths;
};
