import { BlurBox } from '@/components';
import { DAY_OF_WEEK_ARRAY, DAY_OF_WEEK_TEXT, MAX_YOASOBI_DURATION_MINUTES, MIN_YOASOBI_DURATION_MINUTES } from '@/constants';
import { DayOfWeek } from '@/libs';
import { faMinus } from '@fortawesome/free-solid-svg-icons/faMinus';
import { faPlus } from '@fortawesome/free-solid-svg-icons/faPlus';
import { faClock } from '@fortawesome/free-solid-svg-icons/faClock';
import { faStopwatch } from '@fortawesome/free-solid-svg-icons/faStopwatch';
import { faBurst } from '@fortawesome/free-solid-svg-icons/faBurst';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { memo, useMemo } from 'react';
import RNDateTimePicker, { DateTimePickerChangeEvent } from '@react-native-community/datetimepicker';
import { ColorTokens, RadioGroup, Separator, Sheet, Stack, Text } from 'tamagui';
import { Platform } from 'react-native';

export type IYoasobiChoiceBoxSheetType = 'startTime' | 'duration' | null;

type IYoasobiChoiceBoxProps = {
  selectedDayOfWeek: DayOfWeek;
  selectableDaysOfWeek: DayOfWeek[];
  isMidnightNotificationEnabled: boolean;
  activeSheet: IYoasobiChoiceBoxSheetType;
  startTimeValue: Date;
  userTimeZone: string;
  durationValue: number;
  onPressShowStartTime: () => void;
  onPressShowDuration: () => void;
  onCloseActiveSheet: () => void;
  onPressDay: (day: DayOfWeek) => void;
  onPressRandomDay: () => void;
  onChangeStartTime: (event: DateTimePickerChangeEvent, date: Date) => void;
  onIncreaseDuration: () => void;
  onDecreaseDuration: () => void;
  onCheckMidnightNotification: (checked: boolean) => void;
};

export const YoasobiChoiceBox = memo<IYoasobiChoiceBoxProps>(
  ({
    selectedDayOfWeek,
    selectableDaysOfWeek,
    isMidnightNotificationEnabled,
    activeSheet,
    startTimeValue,
    userTimeZone,
    durationValue,
    onPressShowStartTime,
    onPressShowDuration,
    onCloseActiveSheet,
    onPressDay,
    onPressRandomDay,
    onCheckMidnightNotification,
    onChangeStartTime,
    onIncreaseDuration,
    onDecreaseDuration,
  }) => {
    const isPlatformAndroid = Platform.OS === 'android';

    const isShowStartTime = activeSheet === 'startTime';
    const isShowDuration = activeSheet === 'duration';

    const startTimeText = useMemo(() => {
      const hours = startTimeValue.getHours().toString().padStart(2, '0');
      const minutes = startTimeValue.getMinutes().toString().padStart(2, '0');
      return `${hours} : ${minutes}`;
    }, [startTimeValue]);

    return (
      <BlurBox>
        <Stack width="$fluid" justify="center" items="center" gap="$size.x5">
          <Stack width="$fluid" justify="center" gap="$size.x2">
            <Stack width="$fluid" flexDirection="row" items="center" gap="$size.x2">
              <Text fontSize="$5" fontWeight="$600" color="$colors.cloudGray">
                Weekly Pick
              </Text>
              <Stack
                justify="center"
                items="center"
                bg="$colors.midnightPurple"
                px="$size.x2"
                py="$size.x0_5"
                style={{ borderRadius: 24 }}>
                <Text fontSize="$3" fontWeight="$700" color="$colors.moonSoftWhite">
                  {userTimeZone}
                </Text>
              </Stack>
            </Stack>
            <Text fontSize="$7" fontWeight="$900" color="$colors.moonSoftWhite">
              요일을 뽑거나, 직접 골라보세요!
            </Text>
          </Stack>
          <Stack width="$fluid" justify="center" gap="$size.x2_5">
            <RadioGroup
              width="$fluid"
              flexDirection="row"
              justify="space-between"
              items="center"
              orientation="horizontal"
              value={selectedDayOfWeek}
              onValueChange={(value) => {
                const day = DAY_OF_WEEK_ARRAY.find((day) => day === value);
                if (day !== undefined) {
                  onPressDay(day);
                }
              }}>
              {DAY_OF_WEEK_ARRAY.map((day) => {
                const isDaySelectable = selectableDaysOfWeek.includes(day);
                const isDayActive = isDaySelectable && day === selectedDayOfWeek;
                const backgroundColor: ColorTokens = isDayActive ? '$colors.moonSoftWhite' : '$colors.midnightPurple';
                const fontColor: ColorTokens = isDayActive ? '$colors.midnightPurple' : '$colors.moonSoftWhite';
                const borderColor: ColorTokens = isDayActive ? '$colors.midnightPurple' : '$colors.cloudGray';
                return (
                  <RadioGroup.Item
                    key={day}
                    value={day}
                    unstyled
                    width="$size.x9"
                    height="$size.x12"
                    justify="center"
                    items="center"
                    bg={backgroundColor}
                    borderWidth={1}
                    borderColor={borderColor}
                    opacity={isDaySelectable ? 1 : 0.35}
                    animation="quick"
                    borderRadius={8}
                    disabled={!isDaySelectable}
                    pressStyle={{ opacity: 0.6 }}>
                    <Text fontSize="$7" fontWeight="$900" color={fontColor}>
                      {DAY_OF_WEEK_TEXT[day]}
                    </Text>
                  </RadioGroup.Item>
                );
              })}
            </RadioGroup>
            <Stack
              width="$fluid"
              flexDirection="row"
              justify="center"
              items="center"
              py="$size.x2"
              bg="$colors.moonSoftWhite"
              gap="$size.x1_5"
              borderWidth={1}
              borderColor="$colors.cloudGray"
              style={{ borderRadius: 12 }}
              pressStyle={{ opacity: 0.6 }}
              onPress={onPressRandomDay}>
              <FontAwesomeIcon size={20} icon={faBurst} color="#313252" />
              <Text fontSize="$7" fontWeight="$800" color="$colors.midnightPurple">
                랜덤 뽑기
              </Text>
            </Stack>
          </Stack>
          <Stack
            width="$fluid"
            borderWidth={1}
            borderColor="$colors.moonSoftWhite"
            px="$size.x4"
            py="$size.x3"
            gap="$size.x2_5"
            style={{ borderRadius: 8 }}>
            <Stack
              width="$fluid"
              flexDirection="row"
              justify="space-between"
              items="center"
              onPress={onPressShowStartTime}>
              <Stack flexDirection="row" items="center" gap="$size.x2">
                <FontAwesomeIcon size={24} icon={faClock} color="#FDE8D6" />
                <Text fontSize="$7" fontWeight="$800" color="$colors.moonSoftWhite">
                  시작 시간
                </Text>
              </Stack>
              <Text fontSize="$8" fontWeight="$700" color="$colors.moonSoftWhite">
                {startTimeText}
              </Text>
            </Stack>
            {isPlatformAndroid ? (
              isShowStartTime && (
                <RNDateTimePicker
                  value={startTimeValue}
                  mode="time"
                  display="spinner"
                  onValueChange={onChangeStartTime}
                  onDismiss={onCloseActiveSheet}
                />
              )
            ) : (
              <Sheet
                modal
                open={isShowStartTime}
                onOpenChange={(open: boolean) => !open && onCloseActiveSheet()}
                snapPoints={[36]}
                dismissOnSnapToBottom
                animation="quick">
                <Sheet.Overlay
                  animation="medium"
                  enterStyle={{ opacity: 1 }}
                  exitStyle={{ opacity: 0 }}
                  bg="rgba(0,0,0,0.4)"
                />
                <Sheet.Frame
                  p="$size.x4"
                  items="center"
                  justify="center"
                  bg="$colors.midnightPurple"
                  borderTopLeftRadius="$size.x3"
                  borderTopRightRadius="$size.x3">
                  <Stack width="$fluid" justify="center" items="flex-end" px="$size.x1">
                    <Stack justify="center" items="center" onPress={onCloseActiveSheet}>
                      <Text fontSize="$5" fontWeight="$700" color="$colors.moonSoftWhite">
                        완료
                      </Text>
                    </Stack>
                  </Stack>
                  <RNDateTimePicker
                    value={startTimeValue}
                    mode="time"
                    display="spinner"
                    textColor="#FDE8D6"
                    onValueChange={onChangeStartTime}
                  />
                </Sheet.Frame>
              </Sheet>
            )}
            <Separator width="$fluid" borderColor="$colors.moonSoftWhite" />
            <Stack
              width="$fluid"
              flexDirection="row"
              justify="space-between"
              items="center"
              onPress={onPressShowDuration}>
              <Stack flexDirection="row" items="center" gap="$size.x2">
                <FontAwesomeIcon size={24} icon={faStopwatch} color="#FDE8D6" />
                <Text fontSize="$7" fontWeight="$800" color="$colors.moonSoftWhite">
                  소요 시간
                </Text>
              </Stack>
              <Text fontSize="$8" fontWeight="$700" color="$colors.moonSoftWhite">
                {durationValue} 분
              </Text>
            </Stack>
            {isShowDuration && (
              <Sheet
                modal
                open={isShowDuration}
                onOpenChange={(open: boolean) => !open && onCloseActiveSheet()}
                snapPoints={[32]}
                moveOnKeyboardChange
                dismissOnSnapToBottom
                animation="quick">
                <Sheet.Overlay
                  animation="medium"
                  enterStyle={{ opacity: 1 }}
                  exitStyle={{ opacity: 0 }}
                  bg="rgba(0,0,0,0.4)"
                />
                <Sheet.Frame
                  p="$size.x4"
                  items="center"
                  justify="center"
                  bg="$colors.midnightPurple"
                  borderTopLeftRadius="$size.x3"
                  borderTopRightRadius="$size.x3">
                  <Stack flex={1} width="$fluid" px="$size.x1" gap="$size.x3">
                    <Stack width="$fluid" flexDirection="row" justify="space-between" px="$size.x1">
                      <Text fontSize="$7" fontWeight="$900" color="$colors.moonSoftWhite">
                        소요 시간
                      </Text>
                      <Stack justify="center" items="center" onPress={onCloseActiveSheet}>
                        <Text fontSize="$5" fontWeight="$700" color="$colors.moonSoftWhite">
                          완료
                        </Text>
                      </Stack>
                    </Stack>
                    <Stack width="$fluid" px="$size.x2">
                      <Text color="$colors.cloudGray">
                        최소 {MIN_YOASOBI_DURATION_MINUTES}분 / 최대 {MAX_YOASOBI_DURATION_MINUTES}분
                      </Text>
                    </Stack>
                    <Stack
                      width="$fluid"
                      flexDirection="row"
                      justify="space-between"
                      items="center"
                      px="$size.x5"
                      py="$size.x6"
                      borderWidth={1}
                      borderColor="$colors.cloudGray"
                      bg="$colors.midnightPurple_Darker"
                      style={{ borderRadius: 20 }}>
                      <Stack
                        width="$fit"
                        p="$size.x5"
                        bg="$colors.midnightPurple"
                        borderWidth={1}
                        borderColor="$colors.cloudGray"
                        style={{ borderRadius: 16 }}
                        onPress={onDecreaseDuration}>
                        <FontAwesomeIcon size={26} color="#858090" icon={faMinus} />
                      </Stack>
                      <Stack
                        justify="center"
                        items="center"
                        px="$size.x6"
                        py="$size.x3"
                        bg="$colors.midnightPurple"
                        style={{ borderRadius: 16 }}>
                        <Text fontSize="$10" fontWeight="$800" color="$colors.moonSoftWhite">
                          {durationValue}
                        </Text>
                        <Text fontSize="$5" color="$colors.moonSoftWhite">
                          분
                        </Text>
                      </Stack>
                      <Stack
                        width="$fit"
                        p="$size.x5"
                        bg="$colors.midnightPurple"
                        borderWidth={1}
                        borderColor="$colors.cloudGray"
                        style={{ borderRadius: 16 }}
                        onPress={onIncreaseDuration}>
                        <FontAwesomeIcon size={26} color="#858090" icon={faPlus} />
                      </Stack>
                    </Stack>
                  </Stack>
                </Sheet.Frame>
              </Sheet>
            )}
          </Stack>
          {/* <Stack
            width="$fluid"
            flexDirection="row"
            justify="space-between"
            items="center"
            px="$size.x6"
            py="$size.x4"
            borderWidth={1}
            boxShadow={isMidnightNotificationEnabled ? '0 0 16px #fed89660' : 'none'}
            borderColor={isMidnightNotificationEnabled ? '$colors.lampYellow' : '$colors.cloudGray'}
            animation="quickest"
            style={{ borderRadius: 8 }}>
            <Stack flexDirection="row" justify="center" items="center" gap="$size.x3">
              <FontAwesomeIcon size={28} icon={faBell} color={isMidnightNotificationEnabled ? '#FED896' : '#858090'} />
              <Text
                fontSize="$7"
                fontWeight="$800"
                color={isMidnightNotificationEnabled ? '$colors.lampYellow' : '$colors.cloudGray'}
                animation="quickest">
                새벽 알림
              </Text>
            </Stack>
            <Switch
              size="$x11"
              defaultChecked={isMidnightNotificationEnabled}
              bg={isMidnightNotificationEnabled ? '$colors.lampYellow' : '$colors.midnightPurple'}
              animation="quickest"
              onCheckedChange={(checked) => onCheckMidnightNotification(checked)}>
              <Switch.Thumb animation="quick" bg="$colors.moonSoftWhite" />
            </Switch>
          </Stack> */}
          {/* Midnight Notification will be updated after back-notification feature is implemented */}
        </Stack>
      </BlurBox>
    );
  },
);
