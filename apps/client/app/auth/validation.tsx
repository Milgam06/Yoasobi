import { useAuth } from '@/providers';
import { ValidationAuthScreen } from '@/screens/auth/validation/validation.auth.screen';
import { Redirect } from 'expo-router';

export default function Validation() {
  const { validationEmail, appUser } = useAuth();
  if (appUser) {
    return <Redirect href="/(tabs)/home" />;
  }
  if (!validationEmail) {
    return <Redirect href="/auth" />;
  }
  return <ValidationAuthScreen email={validationEmail} />;
}
