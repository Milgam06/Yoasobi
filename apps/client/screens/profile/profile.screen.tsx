import { Alert, Button, DefaultLayout } from '@/components';
import { useDeleteAccountMutation } from '@/libs';
import { supabaseAuth } from '@/libs/supabase.lib';
import { useAuth } from '@/providers';
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons/faArrowRightFromBracket';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { memo, useCallback, useRef, useState } from 'react';
import { AlertDialog, ScrollView, Separator, Stack, Text, getTokenValue } from 'tamagui';
import { RecordComponent, UserDetailComponent } from './components';
import { useProfileRecords } from './hooks';

type IAccountAction = 'logout' | 'delete';

export const ProfileScreen = memo(() => {
  const { appUser, authUser, signOut } = useAuth();
  const navbarHeight = useBottomTabBarHeight();

  const { records, loading, error, refetch } = useProfileRecords();
  const [deleteAccount] = useDeleteAccountMutation();

  const [accountAction, setAccountAction] = useState<IAccountAction>();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string>();
  const submittingRef = useRef(false);
  const accountDeletedRef = useRef(false);

  const handleOpenLogout = useCallback(() => {
    setActionError(undefined);
    setAccountAction('logout');
  }, []);

  const handleOpenDelete = useCallback(() => {
    setActionError(undefined);
    setAccountAction('delete');
  }, []);

  const handleCloseAlert = useCallback(() => {
    if (!submittingRef.current && !accountDeletedRef.current) {
      setAccountAction(undefined);
      setActionError(undefined);
    }
  }, []);

  const handleAccountAction = useCallback(async () => {
    if (submittingRef.current || !accountAction) {
      return;
    }
    submittingRef.current = true;
    setIsSubmitting(true);
    setActionError(undefined);
    try {
      const isDeleteAction = accountAction === 'delete';
      if (isDeleteAction && !accountDeletedRef.current) {
        const { data } = await deleteAccount();
        if (!data?.deleteUser.success) {
          throw new Error('계정 삭제를 완료하지 못했어요. 다시 시도해 주세요.');
        }
        accountDeletedRef.current = true;
      }
      try {
        await signOut();
      } catch (signOutError) {
        const { data: sessionData, error: sessionError } = await supabaseAuth.getSession();
        if (sessionError || sessionData.session) {
          throw signOutError;
        }
      }
    } catch (error) {
      const message = accountDeletedRef.current
        ? '계정은 삭제됐지만 로그아웃하지 못했어요. 다시 시도해 주세요.'
        : accountAction === 'delete'
          ? error instanceof Error
            ? error.message
            : '계정 삭제를 완료하지 못했어요. 다시 시도해 주세요.'
          : '로그아웃하지 못했어요. 다시 시도해 주세요.';
      setActionError(message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }, [accountAction, deleteAccount, signOut]);

  const isDeleteAction = accountAction === 'delete';
  const actionTitle = isDeleteAction ? '계정을 삭제할까요?' : '로그아웃할까요?';
  const actionLabel = isDeleteAction ? '계정 삭제' : '로그아웃';
  const actionDescription = isDeleteAction
    ? '계정과 연결된 일정, 기록, 사진이 삭제되며 복구할 수 없어요. 도중에 실패하면 일부 데이터가 먼저 삭제될 수 있어요.'
    : '다시 로그인하면 내 일정과 기록을 확인할 수 있어요.';

  return (
    <DefaultLayout isBlur hasHeader>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ pb: navbarHeight + 16 }}>
        <Stack gap="$size.x8" px="$size.x2" py="$size.x4">
          <Stack gap="$size.x1">
            <Text fontSize="$9" fontWeight="$900" color="$colors.lampYellow">
              내 프로필
            </Text>
            <Text fontSize="$4" fontWeight="$500" color="$colors.cloudGray_Lighter">
              나의 새벽이 쌓이는 곳
            </Text>
          </Stack>
          {appUser && <UserDetailComponent user={appUser} email={authUser?.email} />}
          <RecordComponent
            yoasobiCount={records.yoasobiCount}
            historyCount={records.historyCount}
            loading={loading}
            hasError={!!error}
            onRetry={refetch}
          />
          <Stack gap="$size.x2">
            <Text fontSize="$5" fontWeight="$800" color="$colors.moonSoftWhite">
              계정
            </Text>
            <Button
              px="$size.x0_5"
              bg="transparent"
              justify="space-between"
              disabled={isSubmitting}
              onPress={handleOpenLogout}>
              <Text fontSize="$5" color="$colors.moonSoftWhite">
                로그아웃
              </Text>
              <FontAwesomeIcon icon={faArrowRightFromBracket} color={getTokenValue('$colors.moonSoftWhite')} />
            </Button>
            <Separator borderColor="$colors.cloudGray" opacity={0.4} />
            <Button px={0} bg="transparent" justify="space-between" disabled={isSubmitting} onPress={handleOpenDelete}>
              <Text fontSize="$5" color="$colors.emberRed">
                계정 삭제
              </Text>
              <FontAwesomeIcon icon={faChevronRight} color={getTokenValue('$colors.emberRed')} />
            </Button>
          </Stack>
        </Stack>
      </ScrollView>
      <Alert isOpen={!!accountAction} onClose={handleCloseAlert} alertPadding="$size.x4" contentBorderRadius={12}>
        <Stack gap="$size.x5">
          <Stack gap="$size.x1">
            <AlertDialog.Title
              fontSize="$6"
              fontWeight="$800"
              color={isDeleteAction ? '$colors.emberRed' : '$colors.moonSoftWhite'}>
              {actionTitle}
            </AlertDialog.Title>
            <AlertDialog.Description fontSize="$3" fontWeight="$500" color="$colors.moonSoftWhite">
              {actionDescription}
            </AlertDialog.Description>
          </Stack>
          {!!actionError && (
            <Stack gap="$size.x0_5">
              <Text fontSize="$3" fontWeight="$800" color="$colors.emberRed">
                작업 중 문제가 발생했어요
              </Text>
              <Text fontSize="$2" fontWeight="$500" color="$colors.cloudGray">
                {actionError}
              </Text>
            </Stack>
          )}
          <Stack flexDirection="row" gap="$size.x2">
            <Button
              flex={1}
              bg="$colors.midnightPurple_Darker"
              borderWidth={1}
              borderColor="$colors.cloudGray"
              disabled={isSubmitting || accountDeletedRef.current}
              onPress={handleCloseAlert}>
              <Text fontWeight="$700" color="$colors.moonSoftWhite">
                취소
              </Text>
            </Button>
            <Button
              flex={1}
              bg={isDeleteAction ? '$colors.emberRed' : '$colors.lampYellow'}
              disabled={isSubmitting}
              onPress={handleAccountAction}>
              <Text fontWeight="$700" color="$colors.streetBlack">
                {isSubmitting ? '처리 중...' : actionLabel}
              </Text>
            </Button>
          </Stack>
        </Stack>
      </Alert>
    </DefaultLayout>
  );
});
