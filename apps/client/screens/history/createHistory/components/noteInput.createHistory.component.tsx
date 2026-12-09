import { memo } from 'react';
import { Stack, Text, TextArea } from 'tamagui';

type IHistoryNoteInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
};

export const HistoryNoteInput = memo<IHistoryNoteInputProps>(({ value, onChange, disabled }) => {
  return (
    <Stack width="$fluid" gap="$size.x2">
      <Text color="$colors.moonSoftWhite" fontSize="$6" fontWeight="$700">
        산책 메모
      </Text>
      <TextArea
        width="$fluid"
        height="auto"
        minH="$size.x40"
        value={value}
        onChangeText={onChange}
        editable={!disabled}
        placeholder="걷다가 떠오른 생각을 남겨보세요."
        color="$colors.moonSoftWhite"
        bg="$colors.streetBlack"
        borderColor="$colors.cloudGray"
        verticalAlign="top"
        fontSize="$5"
        px="$size.x3"
        py="$size.x2_5"
      />
    </Stack>
  );
});
