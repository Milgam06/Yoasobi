import { useCreateHistoryMutation, useGetHistoriesQuery } from '@/libs';
import type { GetHistoriesQuery } from '@/libs';
import { useAuth, useDateTime } from '@/providers';
import { ApolloError } from '@apollo/client';
import { ImagePickerAsset, launchImageLibraryAsync } from 'expo-image-picker';
import { useCallback, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { getYoasobiFinishedTime, removeHistoryImages } from '../../utils';
import { uploadHistoryImages } from '../utils';

type IUseCreateHistoryInputProps = {
  yoasobiId: string | undefined;
  onCreated: () => void;
};

type IUseCreateHistoryOutputProps = {
  note: string;
  title: string;
  error: ApolloError | undefined;
  images: ImagePickerAsset[];
  yoasobi: GetHistoriesQuery['getYoasobisWithHistory']['yoasobis'][number] | undefined;
  loading: boolean;
  canCreate: boolean;
  isPicking: boolean;
  isCreating: boolean;
  alertMessage: string | null;
  isYoasobiFinished: boolean;
  setNote: Dispatch<SetStateAction<string>>;
  setTitle: Dispatch<SetStateAction<string>>;
  handleRetry: () => Promise<void>;
  handleCreate: () => Promise<void>;
  handleCloseAlert: () => void;
  handleRemoveImage: (index: number) => void;
  handleSelectImages: () => Promise<void>;
};

export const useCreateHistory = ({
  yoasobiId,
  onCreated,
}: IUseCreateHistoryInputProps): IUseCreateHistoryOutputProps => {
  const { userId } = useAuth();
  const { utcDate } = useDateTime();

  const { data, loading, error, refetch } = useGetHistoriesQuery({
    fetchPolicy: 'network-only',
    skip: !yoasobiId,
  });
  const [createHistoryMutation] = useCreateHistoryMutation();

  const [note, setNote] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [images, setImages] = useState<ImagePickerAsset[]>([]);
  const [isPicking, setIsPicking] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const creationStatus = useRef<'idle' | 'creating' | 'created'>('idle');
  const pickerLocked = useRef<boolean>(false);

  const yoasobi = data?.getYoasobisWithHistory.yoasobis.find(({ id }) => id === yoasobiId);
  const isYoasobiFinished = !!yoasobi && getYoasobiFinishedTime(yoasobi) <= utcDate.getTime();
  const canCreate =
    !!userId &&
    !!title.trim() &&
    !!note.trim() &&
    isYoasobiFinished &&
    !yoasobi?.history &&
    !error &&
    !loading &&
    !isCreating &&
    !isPicking;

  const handleCloseAlert = useCallback(() => {
    setAlertMessage(null);
  }, []);

  const handleSelectImages = useCallback(async () => {
    if (creationStatus.current !== 'idle' || pickerLocked.current) {
      return;
    }
    pickerLocked.current = true;
    setIsPicking(true);
    try {
      const result = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true });
      if (!result.canceled) {
        setImages((previous) => [...previous, ...result.assets]);
      }
    } catch {
      setAlertMessage('사진을 불러오지 못했어요. 사진 접근 권한을 확인하고 다시 시도해주세요.');
    } finally {
      pickerLocked.current = false;
      setIsPicking(false);
    }
  }, []);

  const handleRemoveImage = useCallback((index: number) => {
    if (creationStatus.current === 'idle') {
      setImages((previous) => {
        const filteredImages = previous.filter((_, imageIndex) => imageIndex !== index);
        return filteredImages;
      });
    }
  }, []);

  const handleRetry = useCallback(async () => {
    try {
      await refetch();
    } catch {
      setAlertMessage('산책 정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요.');
    }
  }, [refetch]);

  const handleCreate = useCallback(async () => {
    if (creationStatus.current !== 'idle' || !canCreate || !userId || !yoasobiId) {
      return;
    }
    creationStatus.current = 'creating';
    setIsCreating(true);
    const createHistory = async (): Promise<boolean> => {
      try {
        const paths = await uploadHistoryImages({ images, userId, yoasobiId });
        try {
          const { data } = await createHistoryMutation({
            variables: { input: { yoasobiId, title: title.trim(), note: note.trim(), image: paths } },
          });

          if (!data?.createHistory.historyId) {
            throw new Error('History creation result is missing');
          }
          creationStatus.current = 'created';
          return true;
        } catch (createError) {
          const refetchResult = await refetch().catch(() => null);
          const hasHistory = !!refetchResult?.data.getYoasobisWithHistory.yoasobis.find(({ id }) => id === yoasobiId)
            ?.history;
          const isDefiniteFailure =
            createError instanceof ApolloError && !createError.networkError && createError.graphQLErrors.length > 0;
          if (refetchResult && !hasHistory && isDefiniteFailure) {
            await removeHistoryImages(paths);
            setAlertMessage('기록을 저장하지 못했어요. 잠시 후 다시 시도해주세요.');
            return false;
          }
          if (!hasHistory) {
            setAlertMessage('저장 결과를 확인하지 못했어요. 산책 기록을 다시 조회한 뒤 확인해주세요.');
          }
          if (hasHistory) {
            creationStatus.current = 'created';
          }
          return hasHistory;
        }
      } catch (uploadError) {
        setAlertMessage(uploadError instanceof Error ? uploadError.message : '사진 업로드에 실패했어요.');
        return false;
      } finally {
        if (creationStatus.current === 'creating') {
          creationStatus.current = 'idle';
        }
        setIsCreating(false);
      }
    };

    const isHistoryCreated = await createHistory();
    if (isHistoryCreated) {
      onCreated();
    }
  }, [canCreate, createHistoryMutation, images, note, onCreated, refetch, title, userId, yoasobiId]);

  return {
    note,
    title,
    error,
    images,
    yoasobi,
    loading,
    canCreate,
    isPicking,
    isCreating,
    alertMessage,
    isYoasobiFinished,
    setNote,
    setTitle,
    handleRetry,
    handleCreate,
    handleCloseAlert,
    handleRemoveImage,
    handleSelectImages,
  };
};
