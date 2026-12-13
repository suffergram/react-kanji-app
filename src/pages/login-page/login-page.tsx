import { AuthForm } from '../../components/auth/auth-form/auth-form';
import { login } from '../../state/auth';
import { useAppDispatch } from '../../state/hooks';

export function LoginPage() {
  const dispatch = useAppDispatch();

  const handleSubmit = (email: string, password: string) =>
    dispatch(login(email, password));

  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      mode="login"
      onSubmit={handleSubmit}
    />
  );
}
