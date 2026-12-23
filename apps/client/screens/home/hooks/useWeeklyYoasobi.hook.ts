import { DAY_OF_WEEK_ARRAY } from '@/constants';
import { DayOfWeek, useCreateYoasobiMutation, useGetWeeklyYoasobiLazyQuery } from '@/libs';
import { getLocalToUtcUtil, getUtcToLocalUtil, parseDateTime } from '@/utils';
import { useAuth, useDateTime } from '@/providers';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

type IHomeScreenAlert = 'fetchingIssue' | 'creationIssue' | null;

type IYoasobi = {
  id: string;
  yoasobiDate: Date;
  dayOfWeek: DayOfWeek;
  alarmTime: Date;
  duration: number;
  createdAt: Date;
};

type IUseWeeklyYoasobiProps = {
  selectedDayOfWeek: DayOfWeek | null;
  selectableDaysOfWeek: DayOfWeek[];
  startTime: Date;
  duration: number;
};

export const useWeeklyYoasobi = ({
  selectedDayOfWeek,
  selectableDaysOfWeek,
  startTime,
  duration,
}: IUseWeeklyYoasobiProps) => {
  const { userId, isReady } = useAuth();
  const { isDateTimeReady, userTimeZone, weekStartDate } = useDateTime();

  const weekStartDateString = isDateTimeReady ? weekStartDate?.toISOString() : undefined;

  const [currentYoasobi, setCurrentYoasobi] = useState<IYoasobi | null>(null);

  const [hasWeeklyYoasobiException, setHasWeeklyYoasobiException] = useState<boolean>(false);
  const [homeScreenAlert, setHomeScreenAlert] = useState<IHomeScreenAlert>(null);
  const [isCreationResultUnknown, setIsCreationResultUnknown] = useState<boolean>(false);
  const [hasCompletedCurrentWeekQuery, setHasCompletedCurrentWeekQuery] = useState<boolean>(false);
  const [previousQueryConditions, setPreviousQueryConditions] = useState({ isReady, userId, weekStartDateString });

  if (
    previousQueryConditions.isReady !== isReady ||
    previousQueryConditions.userId !== userId ||
    previousQueryConditions.weekStartDateString !== weekStartDateString
  ) {
    setPreviousQueryConditions({ isReady, userId, weekStartDateString });
    setHasCompletedCurrentWeekQuery(false);
    if (isReady && userId && weekStartDateString) {
      setHomeScreenAlert(null);
      setHasWeeklyYoasobiException(false);
    }
  }

  const isCreationResultUnknownRef = useRef(false);
  const isCreateYoasobiLockedRef = useRef(false);
  const latestWeeklyRequestIdRef = useRef(0);

  const [
    getWeeklyYoasobiQuery,
    { loading: isWeeklyYoasobiLoading, error: weeklyYoasobiError, data: weeklyYoasobiData },
  ] = useGetWeeklyYoasobiLazyQuery({
    fetchPolicy: 'network-only',
    errorPolicy: 'none',
  });

  const [createYoasobiMutation, { loading: isCreatingYoasobi }] = useCreateYoasobiMutation({ errorPolicy: 'none' });

  const newYoasobiDate = useMemo(() => {
    if (!weekStartDate || !userTimeZone || !selectedDayOfWeek) {
      return null;
    }
    try {
      const localWeekStartDate = getUtcToLocalUtil({ utcDate: weekStartDate, timeZone: userTimeZone });
      const selectedDate = new Date(
        Date.UTC(
          localWeekStartDate.getUTCFullYear(),
          localWeekStartDate.getUTCMonth(),
          localWeekStartDate.getUTCDate() + DAY_OF_WEEK_ARRAY.indexOf(selectedDayOfWeek),
          startTime.getHours(),
          startTime.getMinutes(),
        ),
      );
      const newYoasobiUTCDate = getLocalToUtcUtil({
        localDate: selectedDate,
        timeZone: userTimeZone,
      }).toISOString();
      return newYoasobiUTCDate;
    } catch {
      return null;
    }
  }, [weekStartDate, userTimeZone, selectedDayOfWeek, startTime]);

  const weeklyQueryStatus =
    !isReady || !userId || !weekStartDateString || !hasCompletedCurrentWeekQuery || isWeeklyYoasobiLoading
      ? 'loading'
      : weeklyYoasobiError || hasWeeklyYoasobiException || weeklyYoasobiData?.getYoasobi?.yoasobi === undefined
        ? 'error'
        : 'ready';

  const loadingCondition = weeklyQueryStatus === 'loading';
  const fetchingErrorCondition = weeklyQueryStatus === 'error';
  const contentCondition = weeklyQueryStatus === 'ready';

  const createAllowedCondition =
    weeklyQueryStatus === 'ready' &&
    newYoasobiDate !== null &&
    weeklyYoasobiData?.getYoasobi?.yoasobi === null &&
    currentYoasobi === null &&
    !isCreatingYoasobi &&
    !isCreationResultUnknown &&
    selectedDayOfWeek !== null &&
    selectableDaysOfWeek.includes(selectedDayOfWeek);

  const requestWeeklyYoasobi = useCallback(async () => {
    if (!isReady || !userId || !weekStartDateString) {
      return;
    }
    latestWeeklyRequestIdRef.current += 1;
    const requestId = latestWeeklyRequestIdRef.current;
    try {
      const { data, error } = await getWeeklyYoasobiQuery({
        variables: {
          input: {
            weekStartDate: weekStartDateString,
          },
        },
      });
      if (requestId !== latestWeeklyRequestIdRef.current) {
        return;
      }
      const yoasobi = data?.getYoasobi?.yoasobi;
      const hasFetchingException = error || yoasobi === undefined;
      if (hasFetchingException) {
        throw new Error('Yoasobi fetching result is missing');
      }
      setCurrentYoasobi(
        yoasobi !== null
          ? {
              ...yoasobi,
              yoasobiDate: parseDateTime(yoasobi.yoasobiDate),
              alarmTime: parseDateTime(yoasobi.alarmTime),
              createdAt: parseDateTime(yoasobi.createdAt),
            }
          : null,
      );
      isCreationResultUnknownRef.current = false;
      setIsCreationResultUnknown(false);
    } catch {
      if (requestId !== latestWeeklyRequestIdRef.current) {
        return;
      }
      setHasWeeklyYoasobiException(true);
      setHomeScreenAlert('fetchingIssue');
    } finally {
      if (requestId === latestWeeklyRequestIdRef.current) {
        setHasCompletedCurrentWeekQuery(true);
      }
    }
  }, [getWeeklyYoasobiQuery, isReady, userId, weekStartDateString]);

  const fetchWeeklyYoasobi = useCallback(async () => {
    if (!isReady || !userId || !weekStartDateString) {
      return;
    }
    setHomeScreenAlert(null);
    setHasWeeklyYoasobiException(false);
    await requestWeeklyYoasobi();
  }, [isReady, userId, weekStartDateString, requestWeeklyYoasobi]);

  const createNewYoasobi = useCallback(async () => {
    const shouldBlockYoasobiCreation =
      isCreateYoasobiLockedRef.current || isCreationResultUnknownRef.current || !userId || !createAllowedCondition;
    if (shouldBlockYoasobiCreation || !newYoasobiDate || !selectedDayOfWeek) {
      return;
    }
    isCreateYoasobiLockedRef.current = true;
    const requestId = latestWeeklyRequestIdRef.current;
    try {
      const { data, errors } = await createYoasobiMutation({
        variables: {
          input: {
            dayOfWeek: selectedDayOfWeek,
            yoasobiDate: newYoasobiDate,
            alarmTime: newYoasobiDate,
            duration,
          },
        },
        fetchPolicy: 'network-only',
      });
      const createdYoasobi = data?.createYoasobi?.yoasobi;
      if (errors?.length || !createdYoasobi) {
        throw new Error('Yoasobi creation result is missing');
      }
      if (requestId !== latestWeeklyRequestIdRef.current) {
        return;
      }
      setCurrentYoasobi({
        ...createdYoasobi,
        yoasobiDate: parseDateTime(createdYoasobi.yoasobiDate),
        alarmTime: parseDateTime(createdYoasobi.alarmTime),
        createdAt: parseDateTime(createdYoasobi.createdAt),
      });
    } catch {
      if (requestId !== latestWeeklyRequestIdRef.current) {
        return;
      }
      isCreationResultUnknownRef.current = true;
      setIsCreationResultUnknown(true);
      setHomeScreenAlert('creationIssue');
    } finally {
      isCreateYoasobiLockedRef.current = false;
    }
  }, [createAllowedCondition, createYoasobiMutation, duration, selectedDayOfWeek, userId, newYoasobiDate]);

  useLayoutEffect(() => {
    return () => {
      latestWeeklyRequestIdRef.current += 1;
    };
  }, [isReady, userId, weekStartDateString]);

  useEffect(() => {
    if (isReady && userId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      requestWeeklyYoasobi();
    }
  }, [userId, isReady, requestWeeklyYoasobi]);

  return {
    currentYoasobi,
    newYoasobiDate,
    loadingCondition,
    fetchingErrorCondition,
    contentCondition,
    createAllowedCondition,
    isCreatingYoasobi,
    isCreationResultUnknown,
    homeScreenAlert,
    setHomeScreenAlert,
    fetchWeeklyYoasobi,
    createNewYoasobi,
  };
};
