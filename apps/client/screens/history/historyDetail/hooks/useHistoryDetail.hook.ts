import { useGetHistoryWithYoasobiQuery } from '@/libs';

export const useHistoryDetail = ({ id }: { id: string }) => {
  const { data, error, refetch } = useGetHistoryWithYoasobiQuery({
    variables: { input: { historyId: id } },
    fetchPolicy: 'network-only',
  });
  const yoasobi = data?.getHistoryWithYoasobi.yoasobi;
  const history = data?.getHistoryWithYoasobi.history;
  return { yoasobi, history, error, refetch };
};
