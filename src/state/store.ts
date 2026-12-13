import { applyMiddleware, combineReducers, createStore } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import { quizReducer } from './quiz/quiz-reducer';
import { dictReducer } from './dict/dict-reducer';
import { learnReducer } from './learn/learn-reducer';
import { authReducer } from './auth/auth-reducer';
import {
  authService,
  dictService,
  learnService,
  quizService,
  userService,
} from '../services';

const services = {
  authService,
  dictService,
  learnService,
  userService,
  quizService,
};

export type AppServices = typeof services;

const rootReducer = combineReducers({
  quizState: quizReducer,
  dictState: dictReducer,
  learnState: learnReducer,
  authState: authReducer,
});

export const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk.withExtraArgument(services)))
);
