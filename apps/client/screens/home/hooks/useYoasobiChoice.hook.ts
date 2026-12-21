import { MAX_YOASOBI_DURATION_MINUTES, MIN_YOASOBI_DURATION_MINUTES } from '@/constants';
import { DateTimePickerChangeEvent } from '@react-native-community/datetimepicker';
import { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import type { IYoasobiChoiceBoxSheetType } from '../components';

export const useYoasobiChoice = (utcDate: Date) => {
  const [startTime, setStartTime] = useState<Date>(utcDate);
  const [duration, setDuration] = useState<number>(MIN_YOASOBI_DURATION_MINUTES);

  const [activeSheet, setActiveSheet] = useState<IYoasobiChoiceBoxSheetType>(null);
  const [isMidnightNotificationEnabled, setIsMidnightNotificationEnabled] = useState<boolean>(false);

  const handleCheckMidnightNotification = useCallback((checked: boolean) => {
    setIsMidnightNotificationEnabled(checked);
  }, []);

  const handleShowStartTimeSheet = useCallback(() => {
    setActiveSheet('startTime');
  }, []);

  const handleShowDurationSheet = useCallback(() => {
    setActiveSheet('duration');
  }, []);

  const handleCloseActiveSheet = useCallback(() => {
    setActiveSheet(null);
  }, []);

  const handleChangeStartTime = useCallback((event: DateTimePickerChangeEvent, startTime: Date) => {
    if (Platform.OS === 'android') {
      setActiveSheet(null);
    }
    setStartTime(startTime);
  }, []);

  const handleIncreaseDuration = useCallback(() => {
    setDuration((prev) => {
      const isDurationReachedMax = prev >= MAX_YOASOBI_DURATION_MINUTES;
      if (isDurationReachedMax) {
        return prev;
      }
      return prev + 5;
    });
  }, []);

  const handleDecreaseDuration = useCallback(() => {
    setDuration((prev) => {
      const isDurationReachedMin = prev <= MIN_YOASOBI_DURATION_MINUTES;
      if (isDurationReachedMin) {
        return prev;
      }
      return prev - 5;
    });
  }, []);

  return {
    startTime,
    duration,
    activeSheet,
    isMidnightNotificationEnabled,
    handleChangeStartTime,
    handleIncreaseDuration,
    handleDecreaseDuration,
    handleShowStartTimeSheet,
    handleShowDurationSheet,
    handleCloseActiveSheet,
    handleCheckMidnightNotification,
  };
};
