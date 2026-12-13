import type { AnyAction } from 'redux';
import type { ThunkAction, ThunkDispatch } from 'redux-thunk';
import type {
  AuthService,
  DictService,
  LearnService,
  QuizService,
  UserService,
} from '../services';
import type { RootState } from '../types/root-state';

export interface AppServices {
  authService: AuthService;
  dictService: DictService;
  learnService: LearnService;
  userService: UserService;
  quizService: QuizService;
}

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  AppServices,
  AnyAction
>;

export type AppDispatch = ThunkDispatch<RootState, AppServices, AnyAction>;
