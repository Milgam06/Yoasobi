import { memo, useMemo } from 'react';
import { BlurBox } from '@/components';
import { GetHistoriesQuery } from '@/libs';
import { useDateTime } from '@/providers';
import { extractDateTimeString, getUtcToLocalUtil } from '@/utils';
import { Stack, Text, Separator, Image } from 'tamagui';

type IHistoryDetailBoxProps = {
  yoasobi: GetHistoriesQuery['getYoasobisWithHistory']['yoasobis'][number];
  onOpen: () => void;
};

export const HistoryDetailBox = memo<IHistoryDetailBoxProps>(({ yoasobi, onOpen }) => {
  const { history } = yoasobi;
  const { userTimeZone } = useDateTime();

  const localYoasobiTimeString = useMemo(() => {
    if (!userTimeZone || !yoasobi.yoasobiDate) {
      return null;
    }
    const convertedYoasobiDate = getUtcToLocalUtil({ utcDate: new Date(yoasobi.yoasobiDate), timeZone: userTimeZone });
    const { hours, minutes } = extractDateTimeString({ dateTime: convertedYoasobiDate });
    const yoasobiTimeString = `${hours}:${minutes}`;
    return yoasobiTimeString;
  }, [userTimeZone, yoasobi.yoasobiDate]);

  return (
    <BlurBox px="$size.x4">
      <Stack width="$fluid" justify="center" items="center" gap="$size.x3">
        <Stack flexDirection="row" gap="$size.x3">
          <Stack flex={1} gap="$size.x2">
            <Text color="$colors.moonSoftWhite" fontSize="$6" fontWeight="$800">
              {history?.title}
            </Text>
            <Text color="$colors.lampYellow">
              {localYoasobiTimeString} 시작 · {yoasobi.duration}분 산책
            </Text>
            {!!history?.note && (
              <Text numberOfLines={2} color="$colors.moonSoftWhite">
                {history.note}
              </Text>
            )}
          </Stack>
          {!!history?.image.length && (
            <Image source={{ uri: history.image[0] }} style={{ width: 68, aspectRatio: 1, borderRadius: 10 }} />
          )}
        </Stack>
        <Separator width="$fluid" borderColor="$colors.cloudGray" opacity={0.45} />
        <Stack width="$fluid" justify="center" onPress={onOpen}>
          <Text fontWeight="$700" color="$colors.lampYellow">
            자세히 보기　›
          </Text>
        </Stack>
      </Stack>
    </BlurBox>
  );
});
