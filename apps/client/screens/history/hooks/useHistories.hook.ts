import { useGetHistoriesQuery } from '@/libs';
import { useDateTime } from '@/providers';

const getYoasobiFinishedTime = ({ yoasobiDate, duration }: { yoasobiDate: string; duration: number }): number => {
  const finishedTime = Date.parse(yoasobiDate) + duration * 60_000;
  return finishedTime;
};

export const useHistories = () => {
  const { utcDate } = useDateTime();
  const { data, error, loading, refetch } = useGetHistoriesQuery({ fetchPolicy: 'network-only' });
  const nowDateTime = utcDate.getTime();
  const finishedYoasobis = data?.getYoasobisWithHistory.yoasobis.filter((yoasobi) => {
    const finishedTime = getYoasobiFinishedTime(yoasobi);
    const isFinished = finishedTime <= nowDateTime;
    return isFinished;
  });

  return { finishedYoasobis, error, loading, refetch };
};
