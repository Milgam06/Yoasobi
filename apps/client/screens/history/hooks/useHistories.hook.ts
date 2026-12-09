import { useGetHistoriesLazyQuery } from '@/libs';
import { useDateTime } from '@/providers';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { getYoasobiFinishedTime } from '../utils';

export const useHistories = () => {
  const { utcDate } = useDateTime();
  const [loadHistories, { data, error, loading, called }] = useGetHistoriesLazyQuery({ fetchPolicy: 'network-only' });
  const [requestError, setRequestError] = useState<Error>();

  const refetch = useCallback(async () => {
    setRequestError(undefined);
    try {
      await loadHistories();
    } catch (error) {
      const causedError = error instanceof Error ? error : new Error(String(error));
      setRequestError(causedError);
    }
  }, [loadHistories]);

  const handleFocus = useCallback(() => {
    refetch();
  }, [refetch]);

  useFocusEffect(handleFocus);
  const nowDateTime = utcDate.getTime();
  const finishedYoasobis = data?.getYoasobisWithHistory.yoasobis.filter((yoasobi) => {
    const finishedTime = getYoasobiFinishedTime(yoasobi);
    const isFinished = finishedTime <= nowDateTime;
    return isFinished;
  });

  return { finishedYoasobis, error: requestError ?? error, loading: loading || !called, refetch };
};
