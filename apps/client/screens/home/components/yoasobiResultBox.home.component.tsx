import { BlurBox } from '@/components';
import { DAY_OF_WEEK_ARRAY, DAY_OF_WEEK_TEXT, MS_PER_DAY } from '@/constants';
import { getUtcToLocalUtil } from '@/utils';
import { faAlarmClock } from '@fortawesome/free-solid-svg-icons/faAlarmClock';
import { faMoon } from '@fortawesome/free-solid-svg-icons/faMoon';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { memo } from 'react';
import { Progress, Stack, Text } from 'tamagui';
import { useDateTime } from '@/providers';

type IYoasobiResultBoxProps = {
  yoasobiDate: Date;
  createdDate: Date;
};

export const YoasobiResultBox = memo<IYoasobiResultBoxProps>(({ yoasobiDate, createdDate }) => {
  const { deviceLocalDate, deviceTimeZone } = useDateTime();
  const deviceLocalYoasobiDateTime = getUtcToLocalUtil({ utcDate: yoasobiDate, timeZone: deviceTimeZone });
  const yoasobiTimeText = deviceLocalYoasobiDateTime.toISOString().slice(11, 16);

  const today = new Date(deviceLocalDate.toISOString().slice(0, 10));
  const deviceLocalYoasobiDay = new Date(deviceLocalYoasobiDateTime.toISOString().slice(0, 10));
  const yoasobiDay = DAY_OF_WEEK_ARRAY[deviceLocalYoasobiDay.getUTCDay()];
  const remainingDays = Math.max(0, (deviceLocalYoasobiDay.getTime() - today.getTime()) / MS_PER_DAY);
  const isDday = remainingDays <= 0;
  const ddayText = isDday ? 'D-DAY' : `D-${remainingDays}`;

  const nowDateTime = Date.now();
  const yoasobiDateTime = yoasobiDate.getTime();
  const createdDateTime = createdDate.getTime();
  const totalDuration = yoasobiDateTime - createdDateTime;
  const elapsedTime = Math.max(0, Math.min(totalDuration, nowDateTime - createdDateTime));
  const elapsedProgress = totalDuration > 0 ? Math.round((elapsedTime / totalDuration) * 100) : 0;
  return (
    <BlurBox>
      <Stack width="$fluid" justify="center" items="center" gap="$size.x4">
        <Stack width="$fluid" flexDirection="row" justify="space-between" items="flex-start">
          <Stack flex={1} justify="center" gap="$size.x1_5">
            <Text fontSize="$4" color="$colors.cloudGray">
              Your YOASOBI day
            </Text>
            <Text fontSize="$9" fontWeight="$900" color="$colors.moonSoftWhite">
              {DAY_OF_WEEK_TEXT[yoasobiDay]}요일
            </Text>
            <Text fontSize="$6" fontWeight="$400" color="$colors.moonSoftWhite">
              {yoasobiTimeText} 알림
            </Text>
          </Stack>
          <Stack
            width="$fit"
            aspectRatio={1}
            justify="center"
            items="center"
            p="$size.x3"
            bg="$colors.streetBlack"
            style={{ borderRadius: 50 }}>
            <FontAwesomeIcon
              size={30}
              icon={faMoon}
              color="#FED896"
              style={{
                shadowColor: '#FED896',
                shadowOpacity: 1,
                shadowRadius: 14,
                shadowOffset: { width: 0, height: 0 },
              }}
            />
          </Stack>
        </Stack>
        <Stack
          width="$fluid"
          justify="center"
          items="center"
          gap="$size.x4"
          px="$size.x5"
          py="$size.x4"
          bg="$colors.streetBlack"
          borderWidth={1}
          borderColor="$colors.midnightPurple"
          style={{ borderRadius: 16 }}>
          <Stack width="$fluid" flexDirection="row" justify="space-between" items="center">
            <Stack flexDirection="row" justify="center" items="center" gap="$size.x2">
              <FontAwesomeIcon size={14} icon={faAlarmClock} color="#FDE8D6" />
              <Text fontSize="$5" fontWeight="$300" color="$colors.moonSoftWhite">
                카운트다운
              </Text>
            </Stack>
            <Text
              fontSize="$6"
              fontWeight="$700"
              color={isDday ? '$colors.lampYellow' : '$colors.moonSoftWhite'}
              {...(isDday && {
                shadowColor: '$colors.moonSoftWhite',
                shadowOpacity: 1,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 0 },
              })}>
              {ddayText}
            </Text>
          </Stack>
          <Progress size="$x10" bg="$colors.midnightPurple" value={elapsedProgress}>
            <Progress.Indicator
              animation="slow"
              bg={elapsedProgress > 80 ? '$colors.lampYellow' : '$colors.cloudGray'}
            />
          </Progress>
        </Stack>
      </Stack>
    </BlurBox>
  );
});
