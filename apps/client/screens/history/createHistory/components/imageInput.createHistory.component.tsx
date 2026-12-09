import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faImage } from '@fortawesome/free-solid-svg-icons';
import { ImagePickerAsset } from 'expo-image-picker';
import { memo, useCallback } from 'react';
import { Image, ScrollView, Stack, Text } from 'tamagui';
import { config } from '@/tamagui.config';
import { Button } from '@/components';

type IHistoryImageInputProps = {
  images: ImagePickerAsset[];
  disabled: boolean;
  onSelect: () => void;
  onRemove: (index: number) => void;
};

const HistoryImagePreview = memo<{
  image: ImagePickerAsset;
  index: number;
  disabled: boolean;
  onRemove: (index: number) => void;
}>(({ image, index, disabled, onRemove }) => {
  const handleRemove = useCallback(() => {
    onRemove(index);
  }, [index, onRemove]);

  return (
    <Stack width="$size.x24" height="$size.x24">
      <Image source={{ uri: image.uri }} style={{ width: 96, height: 96, borderRadius: 12 }} />
      <Button
        position="absolute"
        t="$size.x1"
        r="$size.x1"
        width="$size.x6"
        height="$size.x6"
        p={0}
        bg="$colors.streetBlack"
        opacity={0.85}
        disabled={disabled}
        onPress={handleRemove}>
        <Text fontSize="$4" color="$colors.moonSoftWhite">
          ×
        </Text>
      </Button>
    </Stack>
  );
});

export const HistoryImageInput = memo<IHistoryImageInputProps>(({ images, disabled, onSelect, onRemove }) => {
  return (
    <Stack gap="$size.x2">
      <Stack flexDirection="row" items="center" gap="$size.x2">
        <Text color="$colors.moonSoftWhite" fontSize="$6" fontWeight="$700">
          사진
        </Text>
      </Stack>
      <Button
        height="$size.x30"
        borderStyle="dashed"
        borderWidth={1}
        borderColor="$colors.cloudGray"
        bg="$colors.midnightPurple_Darker"
        disabled={disabled}
        onPress={onSelect}>
        <Stack items="center" gap="$size.x2">
          <FontAwesomeIcon icon={faImage} color={config.tokens.colors.moonSoftWhite.val} size={20} />
          <Text color="$colors.moonSoftWhite" fontSize="$5" fontWeight="$700">
            사진 추가하기
          </Text>
          <Text color="$colors.cloudGray" fontSize="$3">
            여러 장을 함께 선택할 수 있어요
          </Text>
        </Stack>
      </Button>
      {!!images.length && (
        <ScrollView width="$fluid" horizontal showsHorizontalScrollIndicator={false}>
          <Stack width="$fluid" flexDirection="row" gap="$size.x2">
            {images.map((image, index) => (
              <HistoryImagePreview
                key={`${image.uri}-${index}`}
                image={image}
                index={index}
                disabled={disabled}
                onRemove={onRemove}
              />
            ))}
          </Stack>
        </ScrollView>
      )}
    </Stack>
  );
});
