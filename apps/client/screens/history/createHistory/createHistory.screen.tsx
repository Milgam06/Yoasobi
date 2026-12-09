import { Alert, BlurBox, DefaultLayout } from '@/components';
import { useDateTime } from '@/providers';
import { extractDateTimeString, getUtcToLocalUtil } from '@/utils';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { memo, useCallback, useMemo } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { AlertDialog, Button, ScrollView, Spinner, Stack, Text } from 'tamagui';
import { useCreateHistory } from './hooks';
import { HistoryImageInput, HistoryNoteInput, HistoryTitleInput } from './components';

export const CreateHistoryScreen = memo(() => {
  const { yoasobiId } = useLocalSearchParams<{ yoasobiId?: string }>();
  const route = useRouter();
  const navbarHeight = useBottomTabBarHeight();
  const { userTimeZone } = useDateTime();

  const handleReturn = useCallback(() => {
    route.replace(yoasobiId ? { pathname: '/history', params: { selectedYoasobiId: yoasobiId } } : '/history');
  }, [route, yoasobiId]);

  const {
    note,
    title,
    error,
    images,
    yoasobi,
    loading,
    canCreate,
    isPicking,
    isCreating,
    alertMessage,
    isYoasobiFinished,
    setNote,
    setTitle,
    handleRetry,
    handleCreate,
    handleCloseAlert,
    handleRemoveImage,
    handleSelectImages,
  } = useCreateHistory({ yoasobiId, onCreated: handleReturn });

  const localYoasobiDateTimeString = useMemo(() => {
    if (!userTimeZone || !yoasobi) {
      return null;
    }
    const dateTime = getUtcToLocalUtil({
      utcDate: new Date(yoasobi.yoasobiDate),
      timeZone: userTimeZone,
    });
    const { year, month, dayOfMonth, hours, minutes } = extractDateTimeString({
      dateTime,
    });
    return `${year}년 ${month}월 ${dayOfMonth}일 · ${hours}:${minutes} · ${yoasobi.duration}분 산책`;
  }, [userTimeZone, yoasobi]);

  const showForm = !loading && !error && !!yoasobi && !yoasobi.history && isYoasobiFinished;
  const isInputDisabled = isCreating;
  const unavailableMessage = yoasobi?.history ? '이미 기록이 있는 산책이에요.' : '기록할 수 있는 산책이 없어요.';

  return (
    <DefaultLayout isBlur hasHeader>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ pb: navbarHeight + 16 }}>
          <Stack borderWidth={1} px="$size.x2" gap="$size.x6">
            <Stack width="$fluid" gap="$size.x2">
              <Stack width="$fluid" justify="center">
                <Text fontSize="$5" fontWeight="$600" onPress={handleReturn} color="$colors.cloudGray">
                  ‹ History
                </Text>
              </Stack>
              <Stack gap="$size.x1_5">
                <Text color="$colors.moonSoftWhite" fontSize="$9" fontWeight="$900">
                  산책을 기록해요
                </Text>
                {!!localYoasobiDateTimeString && (
                  <Text fontWeight="$600" color="$colors.lampYellow">
                    {localYoasobiDateTimeString}
                  </Text>
                )}
              </Stack>
            </Stack>
            {!yoasobiId ? (
              <Stack width="$fluid" justify="center" items="center">
                <Text fontSize="$4" fontWeight="$700" py="$size.x4" color="$colors.moonSoftWhite">
                  산책 정보가 없어 기록을 작성할 수 없어요.
                </Text>
              </Stack>
            ) : (
              <Stack width="$fluid">
                {loading && <Spinner color="$colors.lampYellow" />}
                {!!error && (
                  <Stack width="$fluid" justify="center" items="center" gap="$size.x3">
                    <Text fontSize="$4" fontWeight="$700" py="$size.x4" color="$colors.moonSoftWhite">
                      산책 정보가 없어 기록을 작성할 수 없어요.
                    </Text>
                    <Button
                      height="auto"
                      bg="$colors.midnightPurple"
                      px="$size.x4"
                      py="$size.x2"
                      pressStyle={{
                        bg: '$colors.midnightPurple',
                        opacity: 0.8,
                        scale: 0.98,
                      }}
                      onPress={handleRetry}>
                      <Text fontSize="$4" fontWeight="$700" color="$colors.moonSoftWhite">
                        다시 시도
                      </Text>
                    </Button>
                  </Stack>
                )}
                {!loading && !error && !showForm && (
                  <Stack width="$fluid" justify="center" items="center">
                    <Text fontSize="$4" fontWeight="$700" py="$size.x4" color="$colors.moonSoftWhite">
                      {unavailableMessage}
                    </Text>
                  </Stack>
                )}
                {showForm && (
                  <Stack width="$fluid" gap="$size.x4">
                    <BlurBox px="$size.x4">
                      <Stack width="$fluid" gap="$size.x6">
                        <HistoryTitleInput value={title} onChange={setTitle} disabled={isInputDisabled} />
                        <HistoryNoteInput value={note} onChange={setNote} disabled={isInputDisabled} />
                        <HistoryImageInput
                          images={images}
                          onSelect={handleSelectImages}
                          onRemove={handleRemoveImage}
                          disabled={isInputDisabled || isPicking}
                        />
                      </Stack>
                    </BlurBox>
                    <Button
                      height="$fit"
                      py="$size.x4"
                      bg="$colors.lampYellow"
                      color="$colors.streetBlack"
                      disabled={!canCreate}
                      opacity={canCreate || isCreating ? 1 : 0.6}
                      onPress={handleCreate}>
                      <Text fontWeight="$800" fontSize="$5" color="$colors.streetBlack">
                        {isCreating ? '기록 저장 중' : '기록 저장하기'}
                      </Text>
                      {isCreating && <Spinner color="$colors.streetBlack" />}
                    </Button>
                  </Stack>
                )}
              </Stack>
            )}
          </Stack>
        </ScrollView>
      </KeyboardAvoidingView>
      <Alert
        isOpen={!!alertMessage}
        onClose={handleCloseAlert}
        isErrorAlert
        alertPadding="$size.x3"
        contentBorderRadius={12}>
        <Stack gap="$size.x4">
          <Stack gap="$size.x2">
            <AlertDialog.Title fontSize="$8" fontWeight="$700" color="$colors.moonSoftWhite">
              기록 저장 안내
            </AlertDialog.Title>
            <AlertDialog.Description color="$colors.moonSoftWhite">{alertMessage}</AlertDialog.Description>
          </Stack>
          <Button
            height="$fit"
            bg="$colors.lampYellow"
            disabled={!alertMessage}
            pressStyle={{
              bg: '$colors.lampYellow',
              opacity: 0.8,
            }}
            onPress={handleCloseAlert}>
            <Text fontSize="$5" fontWeight="$700" color="$colors.midnightPurple">
              확인
            </Text>
          </Button>
        </Stack>
      </Alert>
    </DefaultLayout>
  );
});
