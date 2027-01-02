import { Alert, BlurBox, Button, LinearGradientLayout } from '@/components';
import { useAuth } from '@/providers';
import { useRouter } from 'expo-router';
import { memo, useCallback, useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { Input, ScrollView, Stack, Text } from 'tamagui';

type IValidationAuthScreenProps = {
  email: string;
};

const codeLength = 6;

export const ValidationAuthScreen = memo<IValidationAuthScreenProps>(({ email }) => {
  const router = useRouter();
  const { compareValidationCode, resendVerificationEmail, hasAppUserError, retryAppUser, session } = useAuth();
  const [code, setCode] = useState('');
  const [isCodeFocused, setIsCodeFocused] = useState(false);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState<'verify' | 'resend' | null>(null);
  const isBusy = !!pending || !!session;

  const handlePressVerify = useCallback(async () => {
    if (isBusy || !code) {
      return;
    }
    setPending('verify');
    setMessage('');
    const result = await compareValidationCode(code);
    if (!result.ok) {
      setMessage(result.message);
    }
    setPending(null);
  }, [code, compareValidationCode, isBusy]);

  const handlePressResend = useCallback(async () => {
    if (isBusy) {
      return;
    }
    setPending('resend');
    setMessage('');
    try {
      await resendVerificationEmail(email);
      setCode('');
      setMessage('인증번호를 다시 보냈어요. 가장 최근에 받은 번호를 입력해 주세요.');
    } catch {
      setMessage('인증번호를 보내지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setPending(null);
    }
  }, [isBusy, resendVerificationEmail, email]);

  const handleChangeCode = useCallback((value: string) => {
    setCode(value.replace(/\D/g, '').slice(0, codeLength));
    setMessage('');
  }, []);

  const handlePressSignUp = useCallback(() => {
    router.replace({ pathname: '/auth', params: { authType: 'signUp' } });
  }, [router]);

  return (
    <LinearGradientLayout hasHeader={false}>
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
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'android' ? 'height' : 'padding'}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Stack px="$size.x2" py="$size.x4" gap="$size.x6">
            <Text fontSize="$6" color="$colors.moonSoftWhite" disabled={isBusy} onPress={handlePressSignUp}>
              {'< 회원가입'}
            </Text>
            <Stack gap="$size.x1">
              <Text fontSize="$9" fontWeight="$900" color="$colors.lampYellow">
                이메일 인증
              </Text>
              <Text fontSize="$5" color="$colors.cloudGray">
                이메일로 받은 인증번호를 입력해 주세요.
              </Text>
            </Stack>
            <BlurBox px="$size.x4">
              <Stack gap="$size.x5">
                <Stack gap="$size.x0_25">
                  <Text fontSize="$6" fontWeight="$600" color="$colors.moonSoftWhite">
                    인증번호
                  </Text>
                  <Text fontSize="$5" color="$colors.cloudGray_Lighter">
                    {email}
                  </Text>
                </Stack>
                <Stack gap="$size.x2">
                  <Stack position="relative">
                    <Stack flexDirection="row" gap="$size.x1" pointerEvents="none">
                      {Array.from({ length: codeLength }, (_, index) => {
                        const isActive = isCodeFocused && !isBusy && index === Math.min(code.length, codeLength - 1);
                        const hasValue = code[index] !== undefined;
                        return (
                          <Stack
                            key={index}
                            flex={1}
                            height="$size.x11"
                            items="center"
                            justify="center"
                            borderWidth={1}
                            style={{
                              borderRadius: 8,
                              ...((isActive || hasValue) && { boxShadow: '0 0 8px #858090' }),
                            }}
                            borderColor={isActive || hasValue ? '$colors.lampYellow' : '$colors.cloudGray'}>
                            <Text fontSize="$7" fontWeight="$900" color="$colors.moonSoftWhite">
                              {code[index]}
                            </Text>
                          </Stack>
                        );
                      })}
                    </Stack>
                    <Input
                      position="absolute"
                      inset={0}
                      width="$fluid"
                      height="$fluid"
                      opacity={0}
                      keyboardType="number-pad"
                      autoComplete="one-time-code"
                      editable={!isBusy}
                      value={code}
                      onFocus={() => setIsCodeFocused(true)}
                      onBlur={() => setIsCodeFocused(false)}
                      onChangeText={handleChangeCode}
                    />
                  </Stack>
                  {!!message && (
                    <Text fontSize="$5" color="$colors.lampYellow">
                      {message}
                    </Text>
                  )}
                </Stack>
              </Stack>
            </BlurBox>
            <Stack items="center" gap="$size.x2">
              <Button
                width="$fluid"
                disabled={!code || isBusy}
                opacity={!code || isBusy ? 0.8 : 1}
                onPress={handlePressVerify}>
                <Text fontSize="$8" fontWeight="$600" color="$colors.midnightPurple">
                  {pending === 'verify' || session ? '인증 중…' : '인증하기'}
                </Text>
              </Button>
              <Text
                fontSize="$5"
                fontWeight="$600"
                py="$size.x3"
                color="$colors.moonSoftWhite"
                disabled={isBusy}
                onPress={handlePressResend}>
                {pending === 'resend' ? '발송 중…' : '인증 번호 다시 받기'}
              </Text>
            </Stack>
          </Stack>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradientLayout>
  );
});
