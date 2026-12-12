import { LoginForm } from '../components/LoginForm';
import { AuthenticationLayout } from '../layouts/AuthenticationLayout';

export function LoginPage() {
  return (
    <AuthenticationLayout>
      <LoginForm />
    </AuthenticationLayout>
  );
}
