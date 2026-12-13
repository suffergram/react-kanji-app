import type { AnyAction, Reducer } from 'redux';
import type { AuthState } from '../../types/root-state';
import { AuthActions } from './auth-action-creators';

export const initialAuthState: AuthState = {
  user: null,
  status: 'unknown',
  isLoading: false,
  error: null,
};

export const authReducer: Reducer<AuthState, AnyAction> = (
  state: AuthState = initialAuthState,
  action: AnyAction
) => {
  switch (action.type) {
    case AuthActions.HandleLoadingAuth:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case AuthActions.HandleSetUser:
      return {
        ...state,
        user: action.payload,
        status: 'authenticated',
        isLoading: false,
        error: null,
      };
    case AuthActions.HandleSetGuest:
      return {
        ...state,
        user: null,
        status: 'guest',
        isLoading: false,
      };
    case AuthActions.HandleError:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case AuthActions.HandleClearErrorAuth:
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};
