import { Alert, BlurBox, Button, DefaultLayout } from '@/components';
import { DAY_OF_WEEK_ARRAY } from '@/constants';
import { DayOfWeek } from '@/libs';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollView, Spinner, Stack, Text } from 'tamagui';
import { useDateTime } from '@/providers';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { YoasobiChoiceBox, YoasobiWeekCompleteBox, YoasobiResultBox } from './components';
import { useWeeklyYoasobi, useYoasobiChoice } from './hooks';

export const HomeScreen = memo(() => {
  const navbarHeight = useBottomTabBarHeight();

  const { userLocalDate, userTimeZone, utcDate } = useDateTime();

  const selectableDaysOfWeek = useMemo(() => {
    if (!userLocalDate) {
      return [];
    }
    return DAY_OF_WEEK_ARRAY.slice(userLocalDate.getUTCDay() + 1);
  }, [userLocalDate]);
  const initialSelectedDayOfWeek = selectableDaysOfWeek[0] ?? null;

  const [selectedDayOfWeek, setSelectedDayOfWeek] = useState<DayOfWeek | null>(initialSelectedDayOfWeek);
  const {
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
  } = useYoasobiChoice(utcDate);

  const {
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
  } = useWeeklyYoasobi({ selectedDayOfWeek, selectableDaysOfWeek, startTime, duration });

  const resultCondition = currentYoasobi !== null;
  const creationFormCondition = !resultCondition && selectedDayOfWeek !== null && selectableDaysOfWeek.length > 0;
  const weekCompleteCondition = !resultCondition && !creationFormCondition;
  const recordCheckDisabledCondition = loadingCondition || isCreatingYoasobi;
  const fetchingAlertCondition = homeScreenAlert === 'fetchingIssue' && fetchingErrorCondition;
  const creationAlertCondition = homeScreenAlert === 'creationIssue';

  const handlePressDay = useCallback(
    (day: DayOfWeek) => {
      if (!selectableDaysOfWeek.includes(day)) {
        return;
      }
      setSelectedDayOfWeek(day);
    },
    [selectableDaysOfWeek],
  );

  const handlePressRandomDay = useCallback(() => {
    if (selectableDaysOfWeek.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * selectableDaysOfWeek.length);
    const selectedRandomDay = selectableDaysOfWeek[randomIndex];
    handlePressDay(selectedRandomDay);
  }, [handlePressDay, selectableDaysOfWeek]);

  const handlePressCreateYoasobi = useCallback(async () => {
    await createNewYoasobi();
  }, [createNewYoasobi]);

  useEffect(() => {
    if (selectedDayOfWeek && selectableDaysOfWeek.includes(selectedDayOfWeek)) {
      return;
    }
    setSelectedDayOfWeek(selectableDaysOfWeek[0] ?? null);
  }, [selectableDaysOfWeek, selectedDayOfWeek]);

  return (
    <DefaultLayout isBlur hasHeader>
      {loadingCondition && (
        <Stack flex={1} justify="center" items="center" gap="$size.x4" pb={navbarHeight}>
          <Spinner size="large" color="$colors.midnightPurple_Darker" />
          <Text fontSize="$6" fontWeight="$700" color="$colors.cloudGray" style={{ textAlign: 'center' }}>
            이번 주 기록을 확인하고 있어요.
          </Text>
        </Stack>
      )}
      {fetchingErrorCondition && (
        <Stack flex={1} justify="center" items="center" gap="$size.x3" pb={navbarHeight}>
          <Text color="$colors.cloudGray" style={{ textAlign: 'center' }}>
            이번 주 기록을 확인하지 못했어요.
          </Text>
          <Button
            bg="$colors.moonSoftWhite"
            px="$size.x4"
            disabled={isCreatingYoasobi}
            onPress={() => setHomeScreenAlert('fetchingIssue')}>
            <Text fontSize="$4" fontWeight="$700" color="$colors.midnightPurple">
              다시 시도
            </Text>
          </Button>
        </Stack>
      )}
      {contentCondition && (
        <ScrollView flex={1} contentContainerStyle={{ pb: navbarHeight + 16 }}>
          <Stack flex={1} px="$size.x2" gap="$size.x4">
            <Stack pt="$size.x4" gap="$size.x1_5">
              <Text fontSize="$7" fontWeight="$500" color="$colors.cloudGray">
                이번주 YOASOBI 를 정해요!
              </Text>
              <Text fontSize="$9" fontWeight="$700" color="$colors.moonSoftWhite">
                새벽 산책 해볼까요?
              </Text>
            </Stack>
            {resultCondition && (
              <YoasobiResultBox yoasobiDate={currentYoasobi.yoasobiDate} createdDate={currentYoasobi.createdAt} />
            )}
            {creationFormCondition && userTimeZone && (
              <Stack flex={1} width="$fluid" gap="$size.x4">
                <YoasobiChoiceBox
                  selectedDayOfWeek={selectedDayOfWeek}
                  selectableDaysOfWeek={selectableDaysOfWeek}
                  isMidnightNotificationEnabled={isMidnightNotificationEnabled}
                  activeSheet={activeSheet}
                  startTimeValue={startTime}
                  userTimeZone={userTimeZone}
                  durationValue={duration}
                  onChangeStartTime={(event, date) => handleChangeStartTime(event, date)}
                  onIncreaseDuration={handleIncreaseDuration}
                  onDecreaseDuration={handleDecreaseDuration}
                  onPressShowStartTime={handleShowStartTimeSheet}
                  onPressShowDuration={handleShowDurationSheet}
                  onCloseActiveSheet={handleCloseActiveSheet}
                  onPressDay={handlePressDay}
                  onPressRandomDay={handlePressRandomDay}
                  onCheckMidnightNotification={handleCheckMidnightNotification}
                />
                {!newYoasobiDate && (
                  <Text color="$colors.cloudGray">계정 시간대에서 사용할 수 있는 시작 시간을 선택해 주세요.</Text>
                )}
                {isCreationResultUnknown ? (
                  <BlurBox px="$size.x4">
                    <Stack width="$fluid" flexDirection="row" justify="space-between" items="center">
                      <Stack gap="$size.x0_5">
                        <Text fontSize="$4" fontWeight="$700" color="$colors.moonSoftWhite">
                          생성 여부를 확인하지 못했어요.
                        </Text>
                        <Text fontSize="$3" fontWeight="$500" color="$colors.cloudGray">
                          이번 주 기록을 확인해 주세요.
                        </Text>
                      </Stack>
                      <Button
                        bg="$colors.midnightPurple"
                        borderColor="$colors.cloudGray"
                        onPress={() => setHomeScreenAlert('creationIssue')}>
                        <Text fontWeight="$700" color="$colors.lampYellow">
                          기록 확인
                        </Text>
                      </Button>
                    </Stack>
                  </BlurBox>
                ) : (
                  <Button width="$fluid" disabled={!createAllowedCondition} onPress={handlePressCreateYoasobi}>
                    <Text fontSize="$8" fontWeight="$800" color="$colors.midnightPurple">
                      생성하기
                    </Text>
                  </Button>
                )}
              </Stack>
            )}
            {weekCompleteCondition && <YoasobiWeekCompleteBox />}
          </Stack>
        </ScrollView>
      )}
      <Alert
        type="RETRY"
        isOpen={fetchingAlertCondition}
        title="기록을 확인하지 못했어요"
        description="잠시 후 다시 시도해 주세요. 조회가 완료되면 이번 주 기록을 확인할 수 있어요."
        onClose={() => setHomeScreenAlert(null)}
        onConfirm={() => fetchWeeklyYoasobi()}
        isConfirmDisabled={recordCheckDisabledCondition}
      />
      <Alert
        type="RETRY"
        isOpen={creationAlertCondition}
        title="생성 결과를 확인할 수 없어요"
        description="기록이 이미 생성됐을 수 있어요."
        onClose={() => setHomeScreenAlert(null)}
        onConfirm={() => fetchWeeklyYoasobi()}
        isConfirmDisabled={recordCheckDisabledCondition}
      />
    </DefaultLayout>
  );
});
