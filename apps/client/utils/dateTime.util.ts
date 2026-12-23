import { DayOfWeek } from '@/libs';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { Platform } from 'react-native';

dayjs.extend(utc);
dayjs.extend(timezone);

type IUtcUtilInput = {
  utcDate: Date;
  timeZone: string;
};

const LOCAL_FORMAT = 'YYYY-MM-DDTHH:mm:ss.SSS';

const DAY_OF_WEEK_INDEX_MAP: Record<DayOfWeek, number> = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
};

export const getUtcToLocalUtil = ({ utcDate, timeZone }: IUtcUtilInput): Date => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(utcDate);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const milliseconds = String(utcDate.getUTCMilliseconds()).padStart(3, '0');
  const localDate = new Date(
    `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}:${values.second}.${milliseconds}Z`,
  );
  return localDate;
};

export const getDateByDayOfWeekUtil = ({
  weekStartUtcDate,
  dayOfWeek,
  timeZone,
}: {
  weekStartUtcDate: Date;
  dayOfWeek: DayOfWeek;
  timeZone: string;
}): Date => {
  const localWeekStartDate = getUtcToLocalUtil({ utcDate: weekStartUtcDate, timeZone });
  const date = dayjs.utc(localWeekStartDate).add(DAY_OF_WEEK_INDEX_MAP[dayOfWeek], 'day').format('YYYY-MM-DD');
  const dateByDayOfWeek = dayjs.tz(date, timeZone).toDate();
  return dateByDayOfWeek;
};

export const getLocalToUtcUtil = ({ localDate, timeZone }: { localDate: Date; timeZone: string }): Date => {
  const year = localDate.getUTCFullYear();
  if (Number.isNaN(year) || year < 100 || year > 9999) {
    throw new RangeError('Invalid local date-time');
  }
  const localDateTime = dayjs.utc(localDate).format(LOCAL_FORMAT);
  const convertedDate = dayjs.tz(localDateTime, timeZone).toDate();
  return convertedDate;
};

export const getWeekStartDateTimeUtil = ({ utcDate, timeZone }: IUtcUtilInput): Date => {
  const localDate = getUtcToLocalUtil({ utcDate, timeZone });
  const sunday = dayjs.utc(localDate).subtract(localDate.getUTCDay(), 'day').format('YYYY-MM-DD');

  // Workaround for Day.js #2891 on iOS ENV.
  if (Platform.OS === 'ios') {
    const utcMidnightTimeStamp = dayjs.utc(sunday).valueOf();
    const getOffset = (timestamp: number): number => {
      const local = getUtcToLocalUtil({ utcDate: new Date(timestamp), timeZone });
      const offset = local.getTime() - timestamp;
      return offset;
    };

    const initialOffset = localDate.getTime() - utcDate.getTime();
    const candidate = utcMidnightTimeStamp - initialOffset;
    const candidateOffset = getOffset(candidate);
    if (candidateOffset === initialOffset) {
      return new Date(candidate);
    }

    const correctedCandidate = utcMidnightTimeStamp - candidateOffset;
    const correctedOffset = getOffset(correctedCandidate);
    const offset = candidateOffset === correctedOffset ? candidateOffset : Math.min(candidateOffset, correctedOffset);
    const correctedDate = new Date(utcMidnightTimeStamp - offset);
    return correctedDate;
  }

  const weekStartDate = dayjs.tz(sunday, timeZone).toDate();
  return weekStartDate;
};

export const getNextMidnightUtil = ({ utcDate, timeZone }: IUtcUtilInput): Date => {
  const localDate = getUtcToLocalUtil({ utcDate, timeZone });
  const tomorrow = dayjs.utc(localDate).add(1, 'day').format('YYYY-MM-DD');
  const nextMidnight = dayjs.tz(tomorrow, timeZone).toDate();
  return nextMidnight;
};

export const parseDateTime = (dateTime: string): Date => {
  const parsedDate = new Date(dateTime);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error(`Invalid DateTime: ${dateTime}`);
  }
  return parsedDate;
};

export const extractDateTimeString = ({
  dateTime,
}: {
  dateTime: Date;
}): { year: string; month: string; dayOfMonth: string; hours: string; minutes: string; seconds: string } => {
  const dateTimeString = dateTime.toISOString();
  return {
    year: dateTimeString.slice(0, 4),
    month: dateTimeString.slice(5, 7),
    dayOfMonth: dateTimeString.slice(8, 10),
    hours: dateTimeString.slice(11, 13),
    minutes: dateTimeString.slice(14, 16),
    seconds: dateTimeString.slice(17, 19),
  };
};
