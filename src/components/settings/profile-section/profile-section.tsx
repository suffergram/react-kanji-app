import { ChangeEvent, FormEventHandler, useRef, useState } from 'react';
import { Avatar } from '../../shared/avatar/avatar';
import { SettingsCard } from '../settings-card/settings-card';
import { TextInput } from '../../shared/text-input/text-input';
import { Field, FieldHint, FieldLabel } from '../../shared/form/style';
import {
  deleteAvatar,
  updateProfile,
  uploadAvatar,
} from '../../../state/auth';
import { useAppDispatch } from '../../../state/hooks';
import { useSettingsForm } from '../../../hooks/use-settings-form';
import type { UserType } from '../../../types/user-type';
import {
  AvatarInput,
  ProfileEmail,
  ProfileSummary,
  RemoveAvatarButton,
} from './style';

type ProfileSectionProps = {
  user: UserType;
};

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_AVATAR_SIZE = 200 * 1024;

export function ProfileSection({ user }: ProfileSectionProps) {
  const dispatch = useAppDispatch();
  const { status, error, setError, resetStatus, submit } = useSettingsForm();

  const [nickname, setNickname] = useState(user.displayName ?? '');
  const [avatar, setAvatar] = useState<File | undefined>();
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const emailName = user.email.split('@')[0];
  const nextDisplayName = nickname.trim() === '' ? null : nickname.trim();
  const isNicknameChanged = nextDisplayName !== user.displayName;
  const isChanged = isNicknameChanged || Boolean(avatar);

  const clearAvatarInput = () => {
    setAvatar(undefined);
    if (avatarInputRef.current) {
      avatarInputRef.current.value = '';
    }
  };

  const handleSubmit: FormEventHandler = async (event) => {
    event.preventDefault();

    await submit(async () => {
      if (isNicknameChanged) {
        const profileError = await dispatch(updateProfile(nextDisplayName));
        if (profileError) return profileError;
        setNickname(nextDisplayName ?? '');
      }

      if (avatar) {
        const avatarError = await dispatch(uploadAvatar(avatar));
        if (avatarError) return avatarError;
        clearAvatarInput();
      }

      return null;
    });
  };

  const handleChangeAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    resetStatus();
    clearAvatarInput();

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Choose a JPEG, PNG or WebP image');
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      setError('Image must be no larger than 200 KB');
      return;
    }

    setAvatar(file);
  };

  const handleDeleteAvatar = () => {
    submit(() => dispatch(deleteAvatar()), clearAvatarInput);
  };

  return (
    <SettingsCard
      title="Profile"
      description="How you appear across the app"
      status={status}
      canSubmit={isChanged}
      error={error}
      successText="Profile updated"
      onSubmit={handleSubmit}
    >
      <ProfileSummary>
        <Avatar user={{ ...user, displayName: nextDisplayName }} size={3.5} />
        <ProfileEmail>{nextDisplayName ?? emailName}</ProfileEmail>
      </ProfileSummary>

      <Field>
        <FieldLabel>Nickname</FieldLabel>
        <TextInput
          fullWidth
          placeholder={emailName}
          value={nickname}
          onChange={(event) => {
            setNickname(event.target.value);
            resetStatus();
          }}
          inputProps={{ maxLength: 32 }}
        />
        <FieldHint>
          Shown instead of your email. Leave it empty to use “{emailName}”.
        </FieldHint>
      </Field>

      <Field>
        <FieldLabel>Avatar</FieldLabel>
        <AvatarInput
          onChange={handleChangeAvatar}
          type="file"
          accept={ALLOWED_TYPES.join(', ')}
          aria-describedby="avatar-file-hint"
          disabled={status === 'saving'}
          ref={avatarInputRef}
        />
        <FieldHint id="avatar-file-hint">
          JPEG, PNG or WebP, up to 200 KB. Choose an image, then click Save.
        </FieldHint>
      </Field>

      {user.avatarUrl && (
        <RemoveAvatarButton
          variant="ghost"
          value="Remove avatar"
          type="button"
          onClick={handleDeleteAvatar}
          disabled={status === 'saving'}
        />
      )}
    </SettingsCard>
  );
}
