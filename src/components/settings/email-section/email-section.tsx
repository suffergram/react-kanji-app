import { FormEventHandler, useState } from 'react';
import { SettingsCard } from '../settings-card/settings-card';
import { TextInput } from '../../shared/text-input/text-input';
import { changeEmail } from '../../../state/auth';
import { useAppDispatch } from '../../../state/hooks';
import { useSettingsForm } from '../../../hooks/use-settings-form';
import type { UserType } from '../../../types/user-type';
import { Field, FieldHint, FieldLabel } from '../../shared/form/style';

type EmailSectionProps = {
  user: UserType;
};

export function EmailSection({ user }: EmailSectionProps) {
  const dispatch = useAppDispatch();
  const { status, error, setError, resetStatus, submit } = useSettingsForm();

  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const canSubmit = Boolean(password && email);

  const handleSubmit: FormEventHandler = async (event) => {
    event.preventDefault();
    setError(null);

    if (email.trim().toLowerCase() === user.email) {
      setError('This is already your current email');
      return;
    }

    await submit(
      () => dispatch(changeEmail(email, password)),
      () => {
        setPassword('');
        setEmail('');
      }
    );
  };

  return (
    <SettingsCard
      title="Email"
      description="Used to log in. Changing it logs you out on all other devices"
      status={status}
      canSubmit={canSubmit}
      error={error}
      successText="Email updated"
      onSubmit={handleSubmit}
    >
      <Field>
        <FieldLabel>New email</FieldLabel>
        <TextInput
          type="email"
          required
          fullWidth
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            resetStatus();
          }}
        />
        <FieldHint>Current email: {user.email}</FieldHint>
      </Field>

      <Field>
        <FieldLabel>Current password</FieldLabel>
        <TextInput
          fullWidth
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            resetStatus();
          }}
          inputProps={{ maxLength: 72 }}
          type="password"
          autoComplete="current-password"
        />
      </Field>
    </SettingsCard>
  );
}
