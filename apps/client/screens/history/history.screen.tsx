import { DefaultLayout } from '@/components';
import { useDateTime } from '@/providers';
import { extractDateTimeString, getUtcToLocalUtil } from '@/utils';
import { useFocusEffect, useRouter } from 'expo-router';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { memo, useCallback, useMemo, useState } from 'react';
import { Button, ScrollView, Spinner, Stack, Text } from 'tamagui';
import { HistoryCalendar, HistoryDetailBox } from './components';
import { useHistories } from './hooks';

export const HistoryScreen = memo(() => {
  const router = useRouter();
  const navbarHeight = useBottomTabBarHeight();
  const { userTimeZone, userLocalDate, refreshDateTime } = useDateTime();
  const [selectedMonth, setSelectedMonth] = useState<string>();
  const [selectedDate, setSelectedDate] = useState<string>();

  const { finishedYoasobis, loading, error, refetch } = useHistories();

  const currentMonth = userLocalDate ? extractDateTimeString({ dateTime: userLocalDate }) : undefined;
  const calendarMonth = useMemo(() => {
    const currentCalendarMonth = currentMonth ? `${currentMonth.year}-${currentMonth.month}` : undefined;
    return selectedMonth ?? currentCalendarMonth;
  }, [selectedMonth, currentMonth]);

  const monthlyYoasobis = useMemo(() => {
    if (!finishedYoasobis || !userTimeZone) {
      return [];
    }
    const formattedYoasobis = finishedYoasobis.map((yoasobi) => {
      const yoasobiLocalDate = getUtcToLocalUtil({ utcDate: new Date(yoasobi.yoasobiDate), timeZone: userTimeZone });
      const { year, month, dayOfMonth } = extractDateTimeString({ dateTime: yoasobiLocalDate });
      return {
        ...yoasobi,
        calendarDate: `${year}-${month}-${dayOfMonth}`,
      };
    });
    const filteredYoasobis = formattedYoasobis.filter(({ calendarDate }) =>
      calendarDate.startsWith(`${calendarMonth}-`),
    );

    return filteredYoasobis;
  }, [finishedYoasobis, userTimeZone, calendarMonth]);

  const monthlyYoasobiDates = useMemo(() => {
    const filteredYoasobiDates = monthlyYoasobis.map(({ calendarDate }) => calendarDate);
    return filteredYoasobiDates;
  }, [monthlyYoasobis]);

  const monthlyTotalDuration = monthlyYoasobis.reduce((total, { duration }) => total + duration, 0);
  const selectedYoasobi = useMemo(() => {
    const yoasobiForSelectedDate = monthlyYoasobis.find(({ calendarDate }) => calendarDate === selectedDate);
    if (!yoasobiForSelectedDate) {
      return monthlyYoasobis[monthlyYoasobis.length - 1];
    }
    return yoasobiForSelectedDate;
  }, [monthlyYoasobis, selectedDate]);

  const showCalendar = !!calendarMonth && !!finishedYoasobis && !(loading && !finishedYoasobis.length) && !error;
  const showLoading = !showCalendar && !error;

  const handleChangeMonth = useCallback((month: string) => {
    setSelectedMonth(month);
    setSelectedDate(undefined);
  }, []);

  const handleOpenDetail = useCallback(() => {
    if (selectedYoasobi?.history) {
      router.push({ pathname: '/history/[id]', params: { id: selectedYoasobi.history.id } });
    }
  }, [router, selectedYoasobi]);

  const handleFocus = useCallback(() => {
    refreshDateTime();
  }, [refreshDateTime]);

  useFocusEffect(handleFocus);

  return (
    <DefaultLayout isBlur hasHeader>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ pb: navbarHeight + 16 }}>
        <Stack gap="$size.x4" px="$size.x2" py="$size.x4">
          <Text fontSize="$9" fontWeight="$900" color="$colors.moonSoftWhite">
            산책 달력
          </Text>
          {!!error && (
            <Stack gap="$size.x2">
              <Text color="$colors.moonSoftWhite">산책 기록을 불러오지 못했어요.</Text>
              <Button onPress={() => refetch()}>다시 시도</Button>
            </Stack>
          )}
          {showLoading && <Spinner color="$colors.lampYellow" />}
          {showCalendar && (
            <>
              <HistoryCalendar
                calendarMonth={calendarMonth}
                yoasobiDates={monthlyYoasobiDates}
                selectedYoasobiDate={selectedYoasobi?.calendarDate}
                onSelectDate={setSelectedDate}
                onMonthChange={handleChangeMonth}
              />
              <Stack flexDirection="row" justify="space-between" items="center">
                <Text color="$colors.moonSoftWhite" fontSize="$6" fontWeight="$800">
                  선택한 산책
                </Text>
                <Text color="$colors.moonSoftWhite" fontSize="$3">
                  이달 {monthlyYoasobis.length}회 · {monthlyTotalDuration}분
                </Text>
              </Stack>
              {selectedYoasobi?.history ? (
                <HistoryDetailBox yoasobi={selectedYoasobi} onOpen={handleOpenDetail} />
              ) : (
                <Text color="$colors.moonSoftWhite">
                  {selectedYoasobi ? '아직 yoasobi에 history가 없어요' : '이달 산책 기록이 없어요'}
                </Text>
              )}
            </>
          )}
        </Stack>
      </ScrollView>
    </DefaultLayout>
  );
});
