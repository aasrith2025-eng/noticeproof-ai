import { RegistrationForm } from '../components/RegistrationForm';
import { AuthenticationLayout } from '../layouts/AuthenticationLayout';

export function RegisterPage() {
  return (
    <AuthenticationLayout>
      <RegistrationForm />
    </AuthenticationLayout>
  );
}
