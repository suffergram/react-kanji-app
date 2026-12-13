import { AuthForm } from '../../components/auth/auth-form/auth-form';
import { register } from '../../state/auth';
import { useAppDispatch } from '../../state/hooks';

export function RegisterPage() {
  const dispatch = useAppDispatch();

  const handleSubmit = (email: string, password: string) =>
    dispatch(register(email, password));

  return (
    <AuthForm
      title="Create an account"
      submitLabel="Sign up"
      mode="register"
      onSubmit={handleSubmit}
    />
  );
}
