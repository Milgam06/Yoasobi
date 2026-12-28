import { memo, useCallback } from 'react';
import { Calendar as RNCalendar, CalendarProps, LocaleConfig } from 'react-native-calendars';
import { Stack, Text } from 'tamagui';

const months = Array.from({ length: 12 }, (_, prevMonth) => {
  return prevMonth + 1 + '월';
});
const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
LocaleConfig.locales.ko = {
  monthNames: months,
  monthNamesShort: months,
  dayNames: weekdays.map((day) => day + '요일'),
  dayNamesShort: weekdays,
  today: '오늘',
};
LocaleConfig.defaultLocale = 'ko';

type ICalendarProps = Pick<CalendarProps, 'dayComponent'> & {
  calendarMonth: string;
  onMonthChange: (yearMonth: string) => void;
};

export const Calendar = memo<ICalendarProps>(({ calendarMonth, onMonthChange, dayComponent }) => {
  const [year, month] = calendarMonth.split('-').map(Number);

  const moveMonth = useCallback(
    (offset: number) => {
      const date = new Date(Date.UTC(year, month - 1 + offset, 1));
      onMonthChange(date.toISOString().slice(0, 7));
    },
    [year, month, onMonthChange],
  );

  const handlePreviousMonth = useCallback(() => {
    moveMonth(-1);
  }, [moveMonth]);

  const handleNextMonth = useCallback(() => {
    moveMonth(1);
  }, [moveMonth]);

  return (
    <Stack>
      <Stack flexDirection="row" justify="space-between" items="center" px="$size.x4">
        <Text color="$colors.moonSoftWhite" fontSize="$7" fontWeight="$800">
          {year}년 {month}월
        </Text>
        <Stack flexDirection="row" items="center" gap="$size.x4">
          {[-1, 1].map((offset) => (
            <Stack
              key={offset}
              px="$size.x2"
              items="center"
              justify="center"
              onPress={offset < 0 ? handlePreviousMonth : handleNextMonth}>
              <Text color="$colors.cloudGray_Lighter" fontSize="$9" fontWeight="$800">
                {offset < 0 ? '‹' : '›'}
              </Text>
            </Stack>
          ))}
        </Stack>
      </Stack>
      <RNCalendar
        key={calendarMonth}
        initialDate={calendarMonth + '-01'}
        hideExtraDays
        hideArrows
        renderHeader={() => null}
        theme={{ calendarBackground: 'transparent', textSectionTitleColor: '#FDE8D6', weekVerticalMargin: 2 }}
        dayComponent={dayComponent}
      />
    </Stack>
  );
});
