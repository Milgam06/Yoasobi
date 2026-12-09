import { memo } from 'react';
import { Input, Stack, Text } from 'tamagui';

type IHistoryTitleInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
};

export const HistoryTitleInput = memo<IHistoryTitleInputProps>(({ value, onChange, disabled }) => {
  return (
    <Stack width="$fluid" gap="$size.x2">
      <Text color="$colors.moonSoftWhite" fontSize="$6" fontWeight="$700">
        제목
      </Text>
      <Input
        width="$fluid"
        height="auto"
        value={value}
        onChangeText={onChange}
        editable={!disabled}
        placeholder="산책의 제목을 지어주세요."
        color="$colors.moonSoftWhite"
        bg="$colors.streetBlack"
        borderColor="$colors.cloudGray"
        fontSize="$5"
        px="$size.x3"
        py="$size.x2_5"
      />
    </Stack>
  );
});
