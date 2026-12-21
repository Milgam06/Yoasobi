import { BlurBox, Button } from '@/components';
import { memo } from 'react';
import { Input, Stack, Text } from 'tamagui';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons/faUser';
import { faAt } from '@fortawesome/free-solid-svg-icons/faAt';
import { faKey } from '@fortawesome/free-solid-svg-icons/faKey';

type ISignUpBoxProps = {
  nickname: string;
  email: string;
  password: string;
  onChangeNickname: (nickname: string) => void;
  onChangeEmail: (email: string) => void;
  onChangePassword: (password: string) => void;
  onPressSignUp: () => void;
  onPressSignUpWithApple: () => void;
  onPressConvertAuthType: () => void;
};

export const SignUpBox = memo<ISignUpBoxProps>(
  ({
    nickname,
    email,
    password,
    onChangeNickname,
    onChangeEmail,
    onChangePassword,
    onPressSignUp,
    onPressSignUpWithApple,
    onPressConvertAuthType,
  }) => {
    const hasInputValues = nickname.trim().length > 0 && email.trim().length > 0 && password.trim().length > 0;
    return (
      <Stack width="$fluid" flex={1} gap="$size.x6">
        <Stack width="$fluid" justify="center">
          <Text fontSize="$10" fontWeight="$900" color="$colors.lampYellow">
            회원가입
          </Text>
          <Text fontSize="$6" fontWeight="$400" color="$colors.cloudGray">
            계정을 만들고, 첫 YOASOBI를 시작해요.
          </Text>
        </Stack>
        <Stack gap="$size.x4">
          {/* {!isPlatformIOS && (
            <Stack>
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP}
                buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
                cornerRadius={8}
                style={{ width: '100%', height: 52 }}
                onPress={onPressSignUpWithApple}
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
          <BlurBox>
            <Stack width="$fluid" gap="$size.x4">
              <Text fontSize="$7" fontWeight="$600" color="$colors.moonSoftWhite">
                이메일로 가입
              </Text>
              <Stack gap="$size.x4">
                <Stack gap="$size.x1">
                  <Text fontSize="$5" color="$colors.cloudGray">
                    닉네임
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
                    <FontAwesomeIcon icon={faUser} size={26} color="#858090" />
                    <Input
                      value={nickname}
                      width="$fluid"
                      placeholder="닉네임을 입력하세요"
                      borderWidth={0}
                      p={0}
                      bg="$colorTransparent"
                      height="$fit"
                      fontSize="$6"
                      color="$colors.moonSoftWhite"
                      onChangeText={onChangeNickname}
                    />
                  </Stack>
                </Stack>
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
        <Stack width="$fluid" items="center" gap="$size.x2_5">
          <Button width="$fluid" disabled={!hasInputValues} opacity={hasInputValues ? 1 : 0.8} onPress={onPressSignUp}>
            <Text fontSize="$8" fontWeight="$600" color="$colors.midnightPurple">
              가입하고 시작하기
            </Text>
          </Button>
          <Stack width="$fluid" flexDirection="row" justify="center" items="center" gap="$size.x2">
            <Text fontSize="$5" fontWeight="$600" color="$colors.cloudGray">
              이미 계정이 있으신가요?
            </Text>
            <Text fontSize="$5" fontWeight="$900" color="$colors.moonSoftWhite" onPress={onPressConvertAuthType}>
              로그인
            </Text>
          </Stack>
        </Stack>
      </Stack>
    );
  },
);
