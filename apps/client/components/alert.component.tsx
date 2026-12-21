import { memo, useMemo } from 'react';
import { AlertDialog, Stack, Text } from 'tamagui';
import { Button } from './button.component';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faExclamation, faRefresh, faSignOut } from '@fortawesome/free-solid-svg-icons';

type IAlertType = 'ERROR' | 'RETRY' | 'SIGN';

type IAlertProps = {
  isOpen: boolean;
  type: IAlertType;
  title: string;
  description: string;
  closeText?: string;
  confirmText?: string;
  isCloseDisabled?: boolean;
  isConfirmDisabled?: boolean;
  errorText?: string;
  onClose: () => void;
  onConfirm?: () => void;
};

export const Alert = memo<IAlertProps>(
  ({
    isOpen,
    type,
    title,
    description,
    closeText,
    confirmText,
    errorText,
    isConfirmDisabled,
    isCloseDisabled,
    onClose,
    onConfirm,
  }) => {
    const alertIcon = useMemo(() => {
      switch (type) {
        case 'ERROR':
          return <FontAwesomeIcon size={24} icon={faExclamation} color="#FFA8A8" />;
        case 'RETRY':
          return <FontAwesomeIcon size={24} icon={faRefresh} color="#FFA8A8" />;
        case 'SIGN':
          return <FontAwesomeIcon size={24} icon={faSignOut} color="#FED896" />;
        default:
          return <FontAwesomeIcon size={24} icon={faExclamation} color="#FFA8A8" />;
      }
    }, [type]);
    return (
      <AlertDialog open={isOpen}>
        <AlertDialog.Portal>
          <AlertDialog.Overlay
            key="overlay"
            animation="200ms"
            enterStyle={{ opacity: 1 }}
            exitStyle={{ opacity: 0 }}
            bg="rgba(0,0,0,0.4)"
            onPress={onClose}
          />
          <AlertDialog.Content
            bg="$colors.midnightPurple_Darker"
            borderWidth={1}
            borderEndEndRadius="$size.x10"
            borderEndStartRadius="$size.x10"
            borderStartEndRadius="$size.x10"
            borderStartStartRadius="$size.x10"
            borderColor={type === 'ERROR' ? '$colors.emberRed' : '$colors.cloudGray'}
            m="$size.x4"
            p="$size.x5"
            y={0}
            enterStyle={{
              scale: 0.96,
              y: 20,
            }}
            animation="200ms">
            <Stack width="$fluid" justify="center" items="center" gap="$size.x6">
              <Stack width="$fluid" justify="center" items="center" gap="$size.x2">
                <Stack
                  width="$size.x12"
                  height="$size.x12"
                  justify="center"
                  items="center"
                  bg={type === 'SIGN' ? '#423B41' : '#433248'}
                  style={{ borderRadius: 50 }}>
                  {alertIcon}
                </Stack>
                <AlertDialog.Title
                  fontSize="$8"
                  fontWeight="$900"
                  color="$colors.moonSoftWhite"
                  style={{ textAlign: 'center' }}>
                  {title}
                </AlertDialog.Title>
                <AlertDialog.Description
                  fontSize="$5"
                  textWrap="wrap"
                  wordWrap="break-word"
                  color="$colors.cloudGray_Lighter"
                  style={{ textAlign: 'center' }}>
                  {description}
                </AlertDialog.Description>
              </Stack>
              {errorText && (
                <Stack gap="$size.x0_5">
                  <Text fontSize="$3" fontWeight="$800" color="$colors.emberRed">
                    작업 중 문제가 발생했어요
                  </Text>
                  <Text fontSize="$2" fontWeight="$500" color="$colors.cloudGray">
                    {errorText}
                  </Text>
                </Stack>
              )}
              <Stack width="$fluid" flexDirection="row" gap="$size.x2">
                <Button py="$size.x2" bg="$colors.lampYellow" flex={1} onPress={onClose} disabled={isCloseDisabled}>
                  <Text fontWeight="$900" color="$colors.midnightPurple">
                    {closeText ?? '닫기'}
                  </Text>
                </Button>
                {onConfirm && (
                  <Button py="$size.x2" flex={1} disabled={isConfirmDisabled} onPress={onConfirm}>
                    <Text fontWeight="$900" color="$colors.midnightPurple">
                      {confirmText ?? '다시 시도'}
                    </Text>
                  </Button>
                )}
              </Stack>
            </Stack>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog>
    );
  },
);
