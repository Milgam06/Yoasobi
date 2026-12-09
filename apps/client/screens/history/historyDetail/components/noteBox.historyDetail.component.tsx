import { memo } from 'react';
import { BlurBox } from '@/components';
import { Stack, Text } from 'tamagui';

type IHistoryDetailNoteBoxProps = { note: string };

export const HistoryDetailNoteBox = memo<IHistoryDetailNoteBoxProps>(({ note }) => {
  return (
    <BlurBox px="$size.x4">
      <Stack width="$fluid" justify="center" gap="$size.x2_5">
        <Text fontSize="$4" fontWeight="$800" color="$colors.moonSoftWhite">
          산책 메모
        </Text>
        <Text fontWeight="$600" color="$colors.moonSoftWhite">
          {note || '아직 작성한 메모가 없어요'}
        </Text>
      </Stack>
    </BlurBox>
  );
});
