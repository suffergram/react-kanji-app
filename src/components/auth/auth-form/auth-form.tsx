import { FormEventHandler, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { TextInput } from '../../shared/text-input/text-input';
import type { LocationState } from '../../../types/location-state';
import { handleClearErrorAuth } from '../../../state/auth';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import {
  Card,
  ErrorMessage,
  Field,
  FieldLabel,
  Form,
  StyledSection,
  SubmitButton,
  SwitchLink,
  SwitchText,
  Title,
} from './style';

type AuthFormProps = {
  title: string;
  submitLabel: string;
  mode: 'login' | 'register';
  onSubmit: (email: string, password: string) => unknown;
};

export function AuthForm({
  title,
  submitLabel,
  mode,
  onSubmit,
}: AuthFormProps) {
  const location = useLocation();
  const { status, error, isLoading } = useAppSelector(
    (state) => state.authState
  );
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(
    () => () => {
      dispatch(handleClearErrorAuth());
    },
    [dispatch]
  );

  const state = location.state as LocationState | null;

  if (status === 'authenticated') {
    const from = state?.from ?? '/';
    return <Navigate to={from} replace />;
  }

  const clearErrorIfNeeded = () => {
    if (error) {
      dispatch(handleClearErrorAuth());
    }
  };

  const handleFormSubmit: FormEventHandler = (event) => {
    event.preventDefault();
    onSubmit(email, password);
  };

  const isLogin = mode === 'login';

  return (
    <StyledSection>
      <Card>
        <Title>{title}</Title>
        <Form onSubmit={handleFormSubmit}>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <TextInput
              type="email"
              autoComplete="email"
              required
              fullWidth
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearErrorIfNeeded();
              }}
            />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <TextInput
              type="password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              required
              fullWidth
              placeholder={isLogin ? 'Password' : 'At least 8 characters'}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearErrorIfNeeded();
              }}
              inputProps={{ minLength: isLogin ? undefined : 8 }}
            />
          </Field>
          {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
          <SubmitButton
            type="submit"
            variant="primary"
            value={submitLabel}
            disabled={isLoading}
          />
        </Form>
        <SwitchText>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <SwitchLink to={isLogin ? '/register' : '/login'} state={state}>
            {isLogin ? 'Sign up' : 'Log in'}
          </SwitchLink>
        </SwitchText>
      </Card>
    </StyledSection>
  );
}
