import { Alert, DefaultLayout, Navbar } from '@/components';
import { useAuth } from '@/providers';
import { BlurTargetView } from 'expo-blur';
import { Redirect, Tabs } from 'expo-router';
import { createRef, RefObject, useCallback, useRef } from 'react';
import { View } from 'react-native';
import { Spinner, Stack } from 'tamagui';

export default function TabsLayout() {
  const { session, isReady, hasAppUserError, retryAppUser } = useAuth();
  const blurTargets = useRef<Record<string, RefObject<View | null>>>({});

  const getBlurTarget = useCallback((routeKey: string) => {
    const existingRef = blurTargets.current[routeKey];
    if (existingRef) {
      return existingRef;
    }
    const newRef = createRef<View>();
    blurTargets.current[routeKey] = newRef;
    return newRef;
  }, []);

  if (!isReady) {
    return (
      <DefaultLayout>
        <Stack flex={1} justify="center" items="center">
          {hasAppUserError ? (
            <Alert
              type="RETRY"
              isOpen
              onClose={retryAppUser}
              title="프로필을 불러오지 못했어요"
              description="다시 시도해 주세요."
              closeText="재시도"
            />
          ) : (
            <Spinner size="large" color="$colors.moonSoftWhite" />
          )}
        </Stack>
      </DefaultLayout>
    );
  }

  if (!session) {
    return <Redirect href={{ pathname: '/greeting' }} />;
  }

  return (
    <Tabs
      screenLayout={({ children, route }) => (
        <BlurTargetView ref={getBlurTarget(route.key)} style={{ flex: 1 }}>
          {children}
        </BlurTargetView>
      )}
      tabBar={(props) => <Navbar {...props} blurTarget={getBlurTarget(props.state.routes[props.state.index].key)} />}
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
