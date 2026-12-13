import { AnyAction, Reducer } from 'redux';
import { QuizState } from '../../types/root-state';
import { QuizActions } from './quiz-action-creators';
import { AnswerType } from '../../types/answer-type';

export const initialQuizState = {
  isLoading: false,
  isOngoing: false,
  isResulting: false,
  answers: [],
  pool: [],
  current: {
    id: -1,
    data: null,
  },
  amount: 5,
  kanjiLevel: 5,
  vocabLevel: 5,
  error: null,
};

export const quizReducer: Reducer<QuizState, AnyAction> = (
  state: QuizState = initialQuizState,
  action: AnyAction
) => {
  switch (action.type) {
    case QuizActions.HandleStartQuiz:
      return {
        ...state,
        isOngoing: true,
        isLoading: false,
        answers: [],
        amount: action.payload.amount,
        pool: [...action.payload.pool],
        error: null,
      };
    case QuizActions.HandleEndQuiz:
      return {
        ...state,
        isOngoing: false,
        isLoading: false,
        isResulting: false,
        pool: [],
        current: {
          id: -1,
          data: null,
        },
        answers: [],
      };
    case QuizActions.HandleNewQuestion:
      return {
        ...state,
        current: {
          id: state.current.id + 1,
          data: state.pool[state.current.id + 1],
        },
      };
    case QuizActions.HandleSubmitAnswer: {
      const answer: AnswerType = action.payload;
      const shouldRepeat = !answer.isRight && state.current.data !== null;

      const updatedPool = shouldRepeat
        ? [...state.pool, state.current.data!]
        : state.pool;
      const updatedAmount = shouldRepeat ? state.amount + 1 : state.amount;
      const nextId = state.current.id + 1;
      const isFinished = nextId >= updatedAmount;

      return {
        ...state,
        answers: [...state.answers, answer],
        pool: updatedPool,
        amount: updatedAmount,
        isResulting: isFinished,
        current: isFinished
          ? { id: 0, data: null }
          : { id: nextId, data: updatedPool[nextId] },
      };
    }
    case QuizActions.HandleAddQuestion:
      return {
        ...state,
        pool: [...state.pool, action.payload],
        amount: state.amount + 1,
      };
    case QuizActions.HandleQuizResult:
      return {
        ...state,
        isResulting: true,
        current: {
          id: 0,
          data: null,
        },
      };
    case QuizActions.HandleKanjiLevel:
      return {
        ...state,
        kanjiLevel: action.payload,
      };
    case QuizActions.HandleVocabLevel:
      return {
        ...state,
        vocabLevel: action.payload,
      };
    case QuizActions.HandleLoading:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case QuizActions.HandleError:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
