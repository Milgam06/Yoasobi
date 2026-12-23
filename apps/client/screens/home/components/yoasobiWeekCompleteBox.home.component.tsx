import { BlurBox } from '@/components';
import { faMoon } from '@fortawesome/free-solid-svg-icons/faMoon';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { memo } from 'react';
import { Stack, Text } from 'tamagui';

export const YoasobiWeekCompleteBox = memo(() => (
  <BlurBox>
    <Stack width="$fluid" justify="center" items="center" gap="$size.x6" py="$size.x4">
      <FontAwesomeIcon
        size={36}
        icon={faMoon}
        color="#FED896"
        style={{
          shadowColor: '#FED896',
          shadowOpacity: 1,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 0 },
        }}
      />
      <Stack justify="center" items="center" gap="$size.x2">
        <Text style={{ textAlign: 'center' }} fontSize="$8" fontWeight="$900" color="$colors.moonSoftWhite">
          이번 주 YOASOBI를 마쳤어요
        </Text>
        <Text style={{ textAlign: 'center' }} fontSize="$5" color="$colors.cloudGray">
          다음 주에 새로운 새벽 산책을 정해보세요.
        </Text>
      </Stack>
    </Stack>
  </BlurBox>
));
