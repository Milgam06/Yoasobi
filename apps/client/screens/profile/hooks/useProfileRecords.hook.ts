import { useGetProfileRecordsLazyQuery } from '@/libs';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';

type IRecords = {
  yoasobiCount?: number;
  historyCount?: number;
};

type IUseProfileRecordsOutputProps = {
  records: IRecords;
  loading: boolean;
  error?: Error;
  refetch: () => Promise<void>;
};

export const useProfileRecords = (): IUseProfileRecordsOutputProps => {
  const [loadRecords, { data, error, loading, called }] = useGetProfileRecordsLazyQuery({
    fetchPolicy: 'network-only',
  });
  const [requestError, setRequestError] = useState<Error>();

  const refetch = useCallback(async () => {
    setRequestError(undefined);
    try {
      await loadRecords();
    } catch (error) {
      const causedError = error instanceof Error ? error : new Error(String(error));
      setRequestError(causedError);
    }
  }, [loadRecords]);

  const handleFocus = useCallback(() => {
    refetch();
  }, [refetch]);

  useFocusEffect(handleFocus);

  const records: IRecords = useMemo(() => {
    const yoasobis = data?.getYoasobisWithHistory.yoasobis;
    const yoasobiCount = yoasobis?.length;
    const historyCount = yoasobis?.filter(({ history }) => !!history).length;
    return { yoasobiCount, historyCount };
  }, [data]);

  return { records: { ...records }, loading: loading || !called, error: requestError ?? error, refetch };
};
