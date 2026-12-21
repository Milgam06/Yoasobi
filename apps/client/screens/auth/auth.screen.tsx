import { Alert, BlurBox, LinearGradientLayout } from '@/components';
import { memo } from 'react';
import { ScrollView, Stack, Text } from 'tamagui';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { LoginBox, SignUpBox } from './components';
import { type IAuthType, useAuthForm } from './hooks';

export type IAuthScreenProps = {
  authType: IAuthType;
};

const isPlatformIOS = Platform.OS === 'ios';

export const AuthScreen = memo<IAuthScreenProps>(({ authType }) => {
  const {
    hasAppUserError,
    retryAppUser,
    authError,
    handleCloseAuthError,
    isCurrentAuthTypeLogin,
    isCurrentAuthTypeSignUp,
    handlePressAuthTypeSignIn,
    handlePressAuthTypeSignUp,
    loginFormData,
    signUpFormData,
    handleChangeLoginEmail,
    handleChangeLoginPassword,
    handlePressLoginWithEmail,
    handlePressConvertAuthType,
    handlePressLoginWithApple,
    handleChangeSignUpEmail,
    handleChangeSignUpPassword,
    handleChangeSignUpNickname,
    handlePressSignUpWithEmail,
  } = useAuthForm(authType);

  const isPlatformAndroid = Platform.OS === 'android';
  return (
    <LinearGradientLayout screenEdge={['top']} hasHeader>
      {hasAppUserError && (
        <Alert
          type="ERROR"
          isOpen={hasAppUserError}
          onClose={retryAppUser}
          closeText="재시도"
          title="프로필 불러오기 실패"
          description="프로필을 불러오지 못했어요. 다시 시도해 주세요."
        />
      )}
      {!!authError && (
        <Alert
          type="ERROR"
          isOpen={!!authError}
          onClose={handleCloseAuthError}
          title={`${authError.authType === 'login' ? '로그인' : '회원가입'} 실패`}
          description={authError.message}
        />
      )}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={isPlatformAndroid ? 'height' : 'padding'}
        keyboardVerticalOffset={0}>
        <ScrollView flex={1} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Stack flex={1} items="center" px="$size.x2" pt="$size.x4" pb="$size.x10" gap="$size.x6">
            <Stack width="$fluid" gap="$size.x3">
              <Text fontSize="$8" fontWeight="$600" color="$colors.moonSoftWhite">
                계정
              </Text>
              <BlurBox px="$size.x2" py="$size.x2">
                <Stack flexDirection="row" justify="center" items="center" gap="$size.x2">
                  <Stack
                    flex={1}
                    height="auto"
                    justify="center"
                    items="center"
                    bg={isCurrentAuthTypeLogin ? '$colors.moonSoftWhite' : '$colorTransparent'}
                    py="$size.x2_5"
                    animation="quicker"
                    style={{ borderRadius: 8 }}
                    onPress={handlePressAuthTypeSignIn}>
                    <Text
                      fontSize="$7"
                      fontWeight="$900"
                      animation="quick"
                      color={isCurrentAuthTypeLogin ? '$colors.midnightPurple' : '$colors.moonSoftWhite'}>
                      로그인
                    </Text>
                  </Stack>
                  <Stack
                    flex={1}
                    height="auto"
                    justify="center"
                    items="center"
                    bg={isCurrentAuthTypeSignUp ? '$colors.moonSoftWhite' : '$colorTransparent'}
                    py="$size.x2_5"
                    animation="quicker"
                    style={{ borderRadius: 8 }}
                    onPress={handlePressAuthTypeSignUp}>
                    <Text
                      fontSize="$7"
                      fontWeight="$900"
                      animation="quick"
                      color={isCurrentAuthTypeSignUp ? '$colors.midnightPurple' : '$colors.moonSoftWhite'}>
                      회원가입
                    </Text>
                  </Stack>
                </Stack>
              </BlurBox>
            </Stack>
            {isCurrentAuthTypeLogin ? (
              <LoginBox
                email={loginFormData.email}
                password={loginFormData.password}
                onChangeEmail={handleChangeLoginEmail}
                onChangePassword={handleChangeLoginPassword}
                onPressLogin={handlePressLoginWithEmail}
                onPressConvertAuthType={handlePressConvertAuthType}
                onPressLoginWithApple={handlePressLoginWithApple}
              />
            ) : (
              <SignUpBox
                email={signUpFormData.email}
                password={signUpFormData.password}
                nickname={signUpFormData.nickname}
                onChangeEmail={handleChangeSignUpEmail}
                onChangePassword={handleChangeSignUpPassword}
                onChangeNickname={handleChangeSignUpNickname}
                onPressSignUp={handlePressSignUpWithEmail}
                onPressSignUpWithApple={handlePressLoginWithApple}
                onPressConvertAuthType={handlePressConvertAuthType}
              />
            )}
          </Stack>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradientLayout>
  );
});
