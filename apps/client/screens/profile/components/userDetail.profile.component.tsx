import { BlurBox } from '@/components';
import { UserEntity } from '@/libs';
import { extractDateTimeString, getUtcToLocalUtil } from '@/utils';
import { faUser } from '@fortawesome/free-solid-svg-icons/faUser';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { memo, useMemo } from 'react';
import { Separator, Stack, Text, getTokenValue } from 'tamagui';

type IUserDetailComponentProps = {
  user: UserEntity;
  email?: string;
};

export const UserDetailComponent = memo<IUserDetailComponentProps>(({ user, email }) => {
  const joinedDate = useMemo(() => {
    const createdDate = new Date(user.createdAt);
    const localDate = getUtcToLocalUtil({ utcDate: createdDate, timeZone: user.timezone });
    const { year, month, dayOfMonth } = extractDateTimeString({ dateTime: localDate });
    const formattedDate = `${year}년 ${month}월 ${dayOfMonth}일`;
    return formattedDate;
  }, [user.createdAt, user.timezone]);

  return (
    <BlurBox px="$size.x4">
      <Stack gap="$size.x3_5">
        <Stack flexDirection="row" justify="center" items="center" gap="$size.x4">
          <Stack
            width="$size.x12"
            height="$size.x12"
            rounded="$size.x6"
            bg="$colors.midnightPurple"
            items="center"
            justify="center">
            <FontAwesomeIcon icon={faUser} size={20} color={getTokenValue('$colors.lampYellow')} />
          </Stack>
          <Stack flex={1} gap="$size.x0_5">
            <Text fontSize="$7" fontWeight="$800" color="$colors.moonSoftWhite">
              {user.name}
            </Text>
            <Text fontSize="$3" fontWeight="$500" color="$colors.cloudGray_Lighter">
              {email ?? '이메일 정보가 없어요.'}
            </Text>
          </Stack>
        </Stack>
        <Separator borderColor="$colors.cloudGray" opacity={0.4} />
        <Text fontSize="$3" fontWeight="$600" color="$colors.cloudGray_Lighter">
          <Text fontSize="$3" fontWeight="$600" color="$colors.lampYellow">
            {joinedDate}
          </Text>{' '}
          부터 함께하고 있어요!
        </Text>
      </Stack>
    </BlurBox>
  );
});
