import { FormEventHandler, useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { TextInput } from '../../shared/text-input/text-input';
import { deleteAccount } from '../../../state/auth';
import { useAppDispatch } from '../../../state/hooks';
import { useSettingsForm } from '../../../hooks/use-settings-form';
import { ErrorMessage, Field, FieldLabel, Form } from '../../shared/form/style';
import {
  Card,
  CardButton,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../settings-card/style';
import { confirmCheckboxSx, confirmLabelSx, Warning } from './style';

export function DeleteSection() {
  const dispatch = useAppDispatch();
  const { status, error, resetStatus, submit } = useSettingsForm();

  const [password, setPassword] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isDeleting = status === 'saving';
  const canDelete = isConfirmed && Boolean(password);

  const handleSubmit: FormEventHandler = async (event) => {
    event.preventDefault();
    await submit(() => dispatch(deleteAccount(password)));
  };

  return (
    <Card $danger>
      <CardHeader>
        <CardTitle $danger>Delete account</CardTitle>
        <CardDescription>
          Permanently remove your account and all of its data
        </CardDescription>
      </CardHeader>

      <Warning>
        This action <b>cannot be undone</b>. Your profile, settings and learning
        progress will be deleted forever.
      </Warning>

      <Form onSubmit={handleSubmit}>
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

        <FormControlLabel
          sx={confirmLabelSx}
          control={
            <Checkbox
              checked={isConfirmed}
              onChange={(event) => {
                setIsConfirmed(event.target.checked);
                resetStatus();
              }}
              sx={confirmCheckboxSx}
            />
          }
          label="I understand this cannot be undone"
        />

        {error && <ErrorMessage role="alert">{error}</ErrorMessage>}

        <CardFooter>
          <CardButton
            type="submit"
            variant="danger"
            value="Delete account"
            disabled={!canDelete || isDeleting}
          />
        </CardFooter>
      </Form>
    </Card>
  );
}
