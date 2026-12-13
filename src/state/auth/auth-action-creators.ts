import type { UserType } from '../../types/user-type';

export enum AuthActions {
  HandleLoadingAuth = 'HANDLE_LOADING_AUTH',
  HandleSetUser = 'HANDLE_SET_USER',
  HandleSetGuest = 'HANDLE_SET_GUEST',
  HandleError = 'HANDLE_ERROR_AUTH',
  HandleClearErrorAuth = 'HANDLE_CLEAR_ERROR_AUTH',
}

export const handleLoadingAuthAction = () => ({
  type: AuthActions.HandleLoadingAuth,
});

export const handleSetUserAction = (data: UserType) => ({
  type: AuthActions.HandleSetUser,
  payload: data,
});

export const handleSetGuestAction = () => ({
  type: AuthActions.HandleSetGuest,
});

export const handleErrorAuthAction = (data: string) => ({
  type: AuthActions.HandleError,
  payload: data,
});

export const handleClearErrorAuth = () => ({
  type: AuthActions.HandleClearErrorAuth,
});
