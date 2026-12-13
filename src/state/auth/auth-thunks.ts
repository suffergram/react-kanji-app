import {
  handleErrorAuthAction,
  handleLoadingAuthAction,
  handleSetGuestAction,
  handleSetUserAction,
} from './auth-action-creators';
import { ApiError } from '../../util/api-error';
import type { UserType } from '../../types/user-type';
import type { AppThunk } from '../types';
import { getErrorMessage } from '../../util/get-error-message';

const executeAuth =
  (request: () => Promise<UserType>): AppThunk<Promise<boolean>> =>
  async (dispatch) => {
    try {
      dispatch(handleLoadingAuthAction());
      const data = await request();
      dispatch(handleSetUserAction(data));
      return true;
    } catch (error: unknown) {
      dispatch(
        handleErrorAuthAction(
          getErrorMessage(error, 'Could not reach the server, please try again')
        )
      );
      return false;
    }
  };

export const login =
  (email: string, password: string): AppThunk<Promise<boolean>> =>
  (dispatch, _getState, { authService }) =>
    dispatch(executeAuth(() => authService.login(email, password)));

export const register =
  (email: string, password: string): AppThunk<Promise<boolean>> =>
  (dispatch, _getState, { authService }) =>
    dispatch(executeAuth(() => authService.register(email, password)));

export const fetchMe =
  (): AppThunk =>
  async (dispatch, _getState, { authService }) => {
    try {
      const data = await authService.me();
      dispatch(handleSetUserAction(data));
    } catch (error: unknown) {
      if (!(error instanceof ApiError && error.status === 401)) {
        // eslint-disable-next-line no-console
        console.error(error);
      }
      dispatch(handleSetGuestAction());
    }
  };

export const logout =
  (): AppThunk =>
  async (dispatch, _getState, { authService }) => {
    try {
      dispatch(handleLoadingAuthAction());
      await authService.logout();
    } catch (error: unknown) {
      // eslint-disable-next-line no-console
      console.error(error);
    } finally {
      dispatch(handleSetGuestAction());
    }
  };

export const deleteAccount =
  (currentPassword: string): AppThunk<Promise<string | null>> =>
  async (dispatch, _getState, { userService }) => {
    try {
      await userService.deleteAccount(currentPassword);
      dispatch(handleSetGuestAction());
      return null;
    } catch (error: unknown) {
      return getErrorMessage(
        error,
        'Could not reach the server, please try again'
      );
    }
  };

const executeUserUpdate =
  (request: () => Promise<UserType>): AppThunk<Promise<string | null>> =>
  async (dispatch) => {
    try {
      const updatedUser = await request();
      dispatch(handleSetUserAction(updatedUser));
      return null;
    } catch (error: unknown) {
      return getErrorMessage(
        error,
        'Could not reach the server, please try again'
      );
    }
  };

export const changeEmail =
  (email: string, currentPassword: string): AppThunk<Promise<string | null>> =>
  (dispatch, _getState, { userService }) =>
    dispatch(
      executeUserUpdate(() => userService.changeEmail(email, currentPassword))
    );

export const updateProfile =
  (displayName: string | null): AppThunk<Promise<string | null>> =>
  (dispatch, _getState, { userService }) =>
    dispatch(executeUserUpdate(() => userService.updateProfile(displayName)));

export const uploadAvatar =
  (avatar: File): AppThunk<Promise<string | null>> =>
  (dispatch, _getState, { userService }) =>
    dispatch(executeUserUpdate(() => userService.uploadAvatar(avatar)));

export const deleteAvatar =
  (): AppThunk<Promise<string | null>> =>
  (dispatch, _getState, { userService }) =>
    dispatch(executeUserUpdate(() => userService.deleteAvatar()));

export const changePassword =
  (
    currentPassword: string,
    newPassword: string
  ): AppThunk<Promise<string | null>> =>
  async (_dispatch, _getState, { userService }) => {
    try {
      await userService.changePassword(currentPassword, newPassword);
      return null;
    } catch (error: unknown) {
      return getErrorMessage(
        error,
        'Could not reach the server, please try again'
      );
    }
  };
