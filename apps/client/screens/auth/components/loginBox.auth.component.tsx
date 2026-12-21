import { BlurBox, Button } from '@/components';
import { memo } from 'react';
import { Input, Stack, Text } from 'tamagui';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAt } from '@fortawesome/free-solid-svg-icons/faAt';
import { faKey } from '@fortawesome/free-solid-svg-icons/faKey';

type ILoginBoxProps = {
  email: string;
  password: string;
  onChangeEmail: (email: string) => void;
  onChangePassword: (password: string) => void;
  onPressLogin: () => void;
  onPressConvertAuthType: () => void;
  onPressLoginWithApple: () => void;
};

export const LoginBox = memo<ILoginBoxProps>(
  ({
    email,
    password,
    onChangeEmail,
    onChangePassword,
    onPressLogin,
    onPressConvertAuthType,
    onPressLoginWithApple,
  }) => {
    const hasInputValues = email.length > 0 && password.length > 0;
    return (
      <Stack width="$fluid" flex={1} gap="$size.x6">
        <Stack width="$fluid" justify="center">
          <Text fontSize="$10" fontWeight="$900" color="$colors.lampYellow">
            로그인
          </Text>
          <Text fontSize="$6" fontWeight="$400" color="$colors.cloudGray">
            다시 만나서 반가워요.
          </Text>
        </Stack>
        <Stack gap="$size.x4">
          {/* {!isPlatformIOS && (
            <Stack>
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
                buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
                cornerRadius={8}
                style={{ width: '100%', height: 52 }}
                onPress={onPressLoginWithApple}
              />
              <Stack flexDirection="row" width="$fluid" justify="center" items="center" gap="$size.x2" px="$size.x1">
                <Separator width="$fluid" borderColor="$colors.cloudGray" />
                <Text fontSize="$3" color="$colors.cloudGray">
                  OR
                </Text>
                <Separator width="$fluid" borderColor="$colors.cloudGray" />
              </Stack>
            </Stack>
          )} */}
          <Stack width="$fluid" gap="$size.x4">
            <BlurBox>
              <Stack width="$fluid" gap="$size.x4">
                <Text fontSize="$7" fontWeight="$600" color="$colors.moonSoftWhite">
                  이메일로 로그인
                </Text>
                <Stack gap="$size.x4">
                  <Stack gap="$size.x1">
                    <Text fontSize="$5" color="$colors.cloudGray">
                      이메일
                    </Text>
                    <Stack
                      flexDirection="row"
                      items="center"
                      px="$size.x3"
                      py="$size.x2_5"
                      borderWidth={1}
                      borderColor="$colors.cloudGray"
                      gap="$size.x2_5"
                      focusStyle={{
                        borderWidth: 1,
                        borderColor: '$colors.moonSoftWhite',
                      }}
                      style={{ borderRadius: 16 }}>
                      <FontAwesomeIcon icon={faAt} size={26} color="#858090" />
                      <Input
                        value={email}
                        width="$fluid"
                        textContentType="emailAddress"
                        keyboardType="email-address"
                        placeholder="이메일을 입력하세요"
                        borderWidth={0}
                        p={0}
                        bg="$colorTransparent"
                        height="$fit"
                        fontSize="$6"
                        color="$colors.moonSoftWhite"
                        onChangeText={onChangeEmail}
                      />
                    </Stack>
                  </Stack>
                  <Stack gap="$size.x1">
                    <Text fontSize="$5" color="$colors.cloudGray">
                      비밀번호
                    </Text>
                    <Stack
                      flexDirection="row"
                      items="center"
                      px="$size.x3"
                      py="$size.x2_5"
                      borderWidth={1}
                      borderColor="$colors.cloudGray"
                      gap="$size.x2_5"
                      focusStyle={{
                        borderWidth: 1,
                        borderColor: '$colors.moonSoftWhite',
                      }}
                      style={{ borderRadius: 16 }}>
                      <FontAwesomeIcon icon={faKey} size={26} color="#858090" />
                      <Input
                        value={password}
                        width="$fluid"
                        secureTextEntry
                        textContentType="password"
                        placeholder="비밀번호를 입력하세요"
                        borderWidth={0}
                        p={0}
                        bg="$colorTransparent"
                        height="$fit"
                        fontSize="$6"
                        color="$colors.moonSoftWhite"
                        onChangeText={onChangePassword}
                      />
                    </Stack>
                  </Stack>
                </Stack>
              </Stack>
            </BlurBox>
          </Stack>
        </Stack>
        <Stack width="$fluid" items="center" gap="$size.x2_5">
          <Button width="$fluid" disabled={!hasInputValues} opacity={hasInputValues ? 1 : 0.8} onPress={onPressLogin}>
            <Text fontSize="$8" fontWeight="$600" color="$colors.midnightPurple">
              로그인
            </Text>
          </Button>
          <Stack width="$fluid" flexDirection="row" justify="center" items="center" gap="$size.x2">
            <Text fontSize="$5" fontWeight="$600" color="$colors.cloudGray">
              Yoasobi는 처음이신가요?
            </Text>
            <Text fontSize="$5" fontWeight="$900" color="$colors.moonSoftWhite" onPress={onPressConvertAuthType}>
              회원가입
            </Text>
          </Stack>
        </Stack>
      </Stack>
    );
  },
);
