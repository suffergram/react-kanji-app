import { ChangeEvent, FormEventHandler, useState } from 'react';
import { SettingsCard } from '../settings-card/settings-card';
import { TextInput } from '../../shared/text-input/text-input';
import { Field, FieldLabel } from '../../shared/form/style';
import { changePassword } from '../../../state/auth';
import { useAppDispatch } from '../../../state/hooks';
import { useSettingsForm } from '../../../hooks/use-settings-form';

const initState = {
  current: '',
  new: '',
  confirmation: '',
};

export function PasswordSection() {
  const dispatch = useAppDispatch();
  const { status, error, setError, resetStatus, submit } = useSettingsForm();

  const [password, setPassword] = useState(initState);

  const canSubmit = Object.values(password).every(Boolean);

  const handleSubmit: FormEventHandler = async (event) => {
    event.preventDefault();
    setError(null);

    if (password.new !== password.confirmation) {
      setError('Passwords do not match');
      return;
    }

    await submit(
      () => dispatch(changePassword(password.current, password.new)),
      () => setPassword(initState)
    );
  };

  const handlePasswordChange =
    (field: keyof typeof initState) =>
    (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      setPassword((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
      resetStatus();
    };

  return (
    <SettingsCard
      title="Password"
      description="Changing your password logs you out on all other devices"
      status={status}
      canSubmit={canSubmit}
      error={error}
      successText="Password updated"
      onSubmit={handleSubmit}
    >
      <Field>
        <FieldLabel>Current password</FieldLabel>
        <TextInput
          fullWidth
          value={password.current}
          onChange={handlePasswordChange('current')}
          inputProps={{ maxLength: 72 }}
          type="password"
          autoComplete="current-password"
        />
      </Field>

      <Field>
        <FieldLabel>New password</FieldLabel>
        <TextInput
          fullWidth
          placeholder="At least 8 characters"
          value={password.new}
          onChange={handlePasswordChange('new')}
          inputProps={{ maxLength: 72, minLength: 8 }}
          type="password"
          autoComplete="new-password"
        />
      </Field>

      <Field>
        <FieldLabel>Confirm new password</FieldLabel>
        <TextInput
          fullWidth
          value={password.confirmation}
          onChange={handlePasswordChange('confirmation')}
          inputProps={{ maxLength: 72, minLength: 8 }}
          type="password"
          autoComplete="new-password"
        />
      </Field>
    </SettingsCard>
  );
}
