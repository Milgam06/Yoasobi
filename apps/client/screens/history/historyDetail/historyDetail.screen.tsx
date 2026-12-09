import { Button, DefaultLayout } from '@/components';
import { useDateTime } from '@/providers';
import { extractDateTimeString, getUtcToLocalUtil } from '@/utils';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { memo, useCallback, useMemo } from 'react';
import { ScrollView, Spinner, Stack, Text } from 'tamagui';
import { useHistoryDetail } from './hooks';
import { HistoryDetailImageSlider, HistoryDetailNoteBox } from './components';
import { useHistoryImages } from '../hooks';

const EMPTY_IMAGES: string[] = [];

export const HistoryDetailScreen = memo(() => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const route = useRouter();
  const navbarHeight = useBottomTabBarHeight();
  const { userTimeZone } = useDateTime();

  const { yoasobi, history, error, refetch } = useHistoryDetail({ id });
  const imageUrls = useHistoryImages(history?.image ?? EMPTY_IMAGES);

  const localYoasobiDateTimeString = useMemo(() => {
    if (!userTimeZone || !yoasobi?.yoasobiDate) {
      return null;
    }
    const convertedYoasobiDate = getUtcToLocalUtil({ utcDate: new Date(yoasobi.yoasobiDate), timeZone: userTimeZone });
    const { year, month, dayOfMonth, hours, minutes } = extractDateTimeString({ dateTime: convertedYoasobiDate });
    const yoasobiDateTimeString = `${year}년 ${month}월 ${dayOfMonth}일 ${hours}:${minutes}`;
    return yoasobiDateTimeString;
  }, [userTimeZone, yoasobi?.yoasobiDate]);

  const handleBack = useCallback(() => {
    route.dismissTo('/history');
  }, [route]);

  const handleRetry = useCallback(async () => {
    try {
      await refetch();
    } catch (error) {
      console.error('산책 기록을 다시 불러오지 못했어요:', error);
    }
  }, [refetch]);

  return (
    <DefaultLayout isBlur hasHeader>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ pb: navbarHeight + 16 }}>
        <Stack px="$size.x2" py="$size.x4" gap="$size.x2">
          <Stack width="$fluid" justify="center">
            <Text fontSize="$5" fontWeight="$600" onPress={handleBack} color="$colors.cloudGray">
              ‹ History
            </Text>
          </Stack>
          {error && (
            <Stack gap="$size.x2">
              <Text color="$colors.moonSoftWhite">산책 기록을 불러오지 못했어요.</Text>
              <Button onPress={handleRetry}>
                <Text fontWeight="$700" color="$colors.midnightPurple">
                  재시도
                </Text>
              </Button>
            </Stack>
          )}
          {!error && history && yoasobi && localYoasobiDateTimeString && (
            <Stack width="$fluid" justify="center" items="center" gap="$size.x6">
              <Stack width="$fluid" gap="$size.x1">
                <Text fontSize="$9" fontWeight="$900" color="$colors.lampYellow">
                  {history.title}
                </Text>
                <Text fontSize="$4" fontWeight="$700" color="$colors.moonSoftWhite">
                  {localYoasobiDateTimeString} · {yoasobi.duration}분 산책
                </Text>
              </Stack>
              <Stack width="$fluid" gap="$size.x5">
                <HistoryDetailImageSlider images={imageUrls} />
                <HistoryDetailNoteBox note={history.note} />
              </Stack>
            </Stack>
          )}
          {!error && (!history || !localYoasobiDateTimeString) && <Spinner color="$colors.lampYellow" />}
        </Stack>
      </ScrollView>
    </DefaultLayout>
  );
});
