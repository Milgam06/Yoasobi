import { memo } from 'react';
import { Stack, Text } from 'tamagui';

export const Header = memo(() => {
  return (
    <Stack width="$fluid" flexDirection="row" justify="space-between" items="center" px="$size.x5" py="$size.x1_5">
      <Stack width="$fit" bg="$colors.midnightPurple_Darker" px="$size.x3" py="$size.x1" style={{ borderRadius: 24 }}>
        <Text fontSize="$4" fontWeight="$700" color="$colors.moonSoftWhite">
          YOASOBI
        </Text>
      </Stack>
    </Stack>
  );
});
