import { useCallback, useMemo, useState } from 'react';
import { useAuth } from '@/providers';
import { useRouter } from 'expo-router';
import { useDidUpdate } from 'rooks';

export type IAuthType = 'login' | 'signUp';

type ILoginFormType = {
  email: string;
  password: string;
};

type ISignUpFormType = {
  nickname: string;
  email: string;
  password: string;
};

type IAuthErrorType = {
  authType: IAuthType;
  message: string;
};

export const useAuthForm = (authType: IAuthType) => {
  const route = useRouter();
  const { appUser, hasAppUserError, retryAppUser, signUpWithEmail, signInWithEmail, signInWithApple } = useAuth();
  const [currentAuthType, setCurrentAuthType] = useState<IAuthType>(authType);
  const [loginFormData, setLoginFormData] = useState<ILoginFormType>({
    email: '',
    password: '',
  });
  const [signUpFormData, setSignUpFormData] = useState<ISignUpFormType>({
    email: '',
    password: '',
    nickname: '',
  });
  const [authError, setAuthError] = useState<IAuthErrorType | null>(null);

  const { isCurrentAuthTypeLogin, isCurrentAuthTypeSignUp } = useMemo(() => {
    const isCurrentAuthTypeLogin = currentAuthType === 'login';
    const isCurrentAuthTypeSignUp = currentAuthType === 'signUp';
    return {
      isCurrentAuthTypeLogin,
      isCurrentAuthTypeSignUp,
    };
  }, [currentAuthType]);

  const handlePressConvertAuthType = useCallback(() => {
    setAuthError(null);
    setCurrentAuthType((prev) => {
      const isPrevAuthTypeLogin = prev === 'login';
      return isPrevAuthTypeLogin ? 'signUp' : 'login';
    });
  }, []);

  const handlePressAuthTypeSignIn = useCallback(() => {
    setAuthError(null);
    setCurrentAuthType('login');
  }, []);

  const handlePressAuthTypeSignUp = useCallback(() => {
    setAuthError(null);
    setCurrentAuthType('signUp');
  }, []);

  const clearFormData = useCallback(() => {
    const isCurrentAuthTypeLogin = currentAuthType === 'login';
    if (isCurrentAuthTypeLogin) {
      setLoginFormData({
        email: '',
        password: '',
      });
      return;
    }
    setSignUpFormData({
      email: '',
      password: '',
      nickname: '',
    });
  }, [currentAuthType]);

  const handleChangeSignUpNickname = useCallback((nickname: string) => {
    setSignUpFormData((prev) => {
      return {
        ...prev,
        nickname,
      };
    });
  }, []);

  const handleChangeSignUpEmail = useCallback((email: string) => {
    setSignUpFormData((prev) => {
      return {
        ...prev,
        email,
      };
    });
  }, []);

  const handleChangeSignUpPassword = useCallback((password: string) => {
    setSignUpFormData((prev) => {
      return {
        ...prev,
        password,
      };
    });
  }, []);

  const handleChangeLoginEmail = useCallback((email: string) => {
    setLoginFormData((prev) => {
      return {
        ...prev,
        email,
      };
    });
  }, []);

  const handleChangeLoginPassword = useCallback((password: string) => {
    setLoginFormData((prev) => {
      return {
        ...prev,
        password,
      };
    });
  }, []);

  const handlePressLoginWithEmail = useCallback(async () => {
    try {
      const response = await signInWithEmail({
        email: loginFormData.email,
        password: loginFormData.password,
      });
      if (!response.ok) {
        setAuthError({ authType: currentAuthType, message: response.message });
        return;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '로그인에 실패했습니다. 다시 시도해주세요.';
      setAuthError({ authType: currentAuthType, message: errorMessage });
    }
  }, [currentAuthType, loginFormData.email, loginFormData.password, signInWithEmail]);

  const handlePressSignUpWithEmail = useCallback(async () => {
    try {
      const response = await signUpWithEmail({
        email: signUpFormData.email,
        password: signUpFormData.password,
        name: signUpFormData.nickname,
      });
      if (!response.ok) {
        setAuthError({ authType: currentAuthType, message: response.message });
        return;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '회원가입에 실패했습니다. 다시 시도해주세요.';
      setAuthError({ authType: currentAuthType, message: errorMessage });
    }
  }, [signUpWithEmail, signUpFormData.email, signUpFormData.password, signUpFormData.nickname, currentAuthType]);

  const handlePressLoginWithApple = useCallback(async () => {
    try {
      const response = await signInWithApple();
      if (!response.ok) {
        setAuthError({ authType: currentAuthType, message: response.message });
        return;
      }
    } catch (error) {
      const errorMessageByAuthType = {
        login: '애플 로그인에 실패했습니다. 다시 시도해주세요.',
        signUp: '애플 회원가입에 실패했습니다. 다시 시도해주세요.',
      };
      const message = error instanceof Error ? error.message : errorMessageByAuthType[currentAuthType];
      setAuthError({ authType: currentAuthType, message });
    }
  }, [currentAuthType, signInWithApple]);

  const handleCloseAuthError = useCallback(() => {
    clearFormData();
    setAuthError(null);
  }, [clearFormData]);

  useDidUpdate(() => {
    if (appUser) {
      route.replace('/(tabs)/home');
    }
  }, [appUser]);

  return {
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
  };
};
