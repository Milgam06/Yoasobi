import { BlurBox, Button } from '@/components';
import { memo, useMemo } from 'react';
import { Separator, Stack, Text } from 'tamagui';

type IRecordComponentProps = {
  yoasobiCount?: number;
  historyCount?: number;
  loading: boolean;
  hasError: boolean;
  onRetry: () => void;
};

export const RecordComponent = memo<IRecordComponentProps>(
  ({ yoasobiCount, historyCount, loading, hasError, onRetry }) => {
    const hasRecords = yoasobiCount !== undefined && historyCount !== undefined;
    const showRecords = hasRecords && !loading && !hasError;

    const description = useMemo(() => {
      if (showRecords && yoasobiCount === 0 && historyCount === 0) {
        return '첫 Yoasobi를 만들고 새벽을 기록해 보세요.';
      }
      if (showRecords && historyCount === 0) {
        return '산책 후 첫 History를 남겨 보세요.';
      }
      return '예약된 일정도 Yoasobi에 포함돼요.';
    }, [showRecords, yoasobiCount, historyCount]);

    const records = useMemo(() => {
      const totalRecords = [
        { title: 'Yoasobi', count: yoasobiCount, label: '등록한 일정' },
        { title: 'History', count: historyCount, label: '작성한 기록' },
      ];
      return totalRecords;
    }, [yoasobiCount, historyCount]);

    return (
      <Stack gap="$size.x2">
        <Text fontSize="$5" fontWeight="$800" color="$colors.moonSoftWhite">
          지금까지의 기록
        </Text>
        <BlurBox px="$size.x4">
          {!hasError && (
            <Stack gap="$size.x4">
              <Stack gap="$size.x1">
                <Text fontSize="$5" fontWeight="$700" color="$colors.moonSoftWhite">
                  기록을 불러오지 못했어요.
                </Text>
                <Text fontSize="$3" fontWeight="$500" color="$colors.cloudGray_Lighter">
                  연결 상태를 확인하고 다시 시도해 주세요.
                </Text>
              </Stack>
              <Button onPress={onRetry}>
                <Text fontWeight="$700" color="$colors.midnightPurple">
                  다시 시도
                </Text>
              </Button>
            </Stack>
          )}
          {!showRecords && (
            <Stack flexDirection="row">
              {records.map(({ title, count, label }, index) => {
                const lastIndex = records.length - 1 === index;
                return (
                  <Stack key={title} flex={1} flexDirection="row" gap="$size.x4">
                    {lastIndex && <Separator vertical borderColor="$colors.cloudGray" opacity={0.4} />}
                    <Stack flex={1} gap="$size.x1_5">
                      <Text fontSize="$5" fontWeight="$800" color="$colors.moonSoftWhite">
                        {title}
                      </Text>
                      <Stack gap="$size.x0_25">
                        <Text fontSize="$9" fontWeight="$800" color="$colors.lampYellow">
                          {count}
                          <Text fontSize="$4" fontWeight="$600">
                            {' '}
                            개
                          </Text>
                        </Text>
                        <Text fontSize="$3" color="$colors.cloudGray_Lighter">
                          {label}
                        </Text>
                      </Stack>
                    </Stack>
                  </Stack>
                );
              })}
            </Stack>
          )}
          {loading && (
            <Stack gap="$size.x3">
              <Stack width="44%" height="$size.x11" rounded="$size.x1_5" bg="$colors.cloudGray" opacity={0.4} />
              <Stack width="70%" height="$size.x6" rounded="$size.x1_5" bg="$colors.cloudGray" opacity={0.4} />
              <Text fontSize="$3" color="$colors.cloudGray">
                기록을 불러오고 있어요...
              </Text>
            </Stack>
          )}
        </BlurBox>
        <Text fontSize="$3" fontWeight="$600" color="$colors.cloudGray_Lighter">
          {description}
        </Text>
      </Stack>
    );
  },
);
