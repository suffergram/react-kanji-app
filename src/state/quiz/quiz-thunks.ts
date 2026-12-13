import {
  handleErrorAction,
  handleLoadingAction,
  handleNewQuestionAction,
  handleStartQuizAction,
} from './quiz-action-creators';
import { QUIZ_AMOUNT } from '../../data/constants/constants';
import type { AppThunk } from '../types';
import { getErrorMessage } from '../../util/get-error-message';

export const startQuiz =
  (kanjiLevel: number, vocabLevel: number): AppThunk =>
  async (dispatch, _getState, { quizService }) => {
    try {
      dispatch(handleLoadingAction());
      const data = await quizService.getRandomQuiz(kanjiLevel, vocabLevel);
      dispatch(handleStartQuizAction(QUIZ_AMOUNT, data));
      dispatch(handleNewQuestionAction());
    } catch (error: unknown) {
      dispatch(
        handleErrorAction(getErrorMessage(error, 'Failed to load quiz'))
      );
    }
  };

export const startLessonQuiz =
  (kanjiList: string[], level: number): AppThunk =>
  async (dispatch, _getState, { quizService }) => {
    try {
      dispatch(handleLoadingAction());
      const pool = await quizService.getLessonsQuiz(kanjiList, level);

      if (pool.length === 0) {
        dispatch(handleErrorAction('No vocabulary found for this lesson'));
        return;
      }

      dispatch(handleStartQuizAction(pool.length, pool));
      dispatch(handleNewQuestionAction());
    } catch (error: unknown) {
      dispatch(
        handleErrorAction(getErrorMessage(error, 'Failed to load lesson quiz'))
      );
    }
  };
