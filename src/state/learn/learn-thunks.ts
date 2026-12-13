import {
  handleErrorLearnAction,
  handleGetLearnAction,
  handleGetLessonsAction,
  handleLoadingLearnAction,
  handleStartLearnAction,
} from './learn-action-creators';
import type { LessonsDTO } from '../../types/lessons-dto';
import type { AppThunk } from '../types';
import { getErrorMessage } from '../../util/get-error-message';

export const fetchLessons =
  (): AppThunk =>
  async (dispatch, _getState, { learnService }) => {
    try {
      dispatch(handleLoadingLearnAction());
      const lessons: LessonsDTO = await learnService.getLessons();
      dispatch(handleGetLessonsAction(lessons));
    } catch (error: unknown) {
      dispatch(
        handleErrorLearnAction(getErrorMessage(error, 'Failed to load lessons'))
      );
    }
  };

export const fetchLessonData =
  (query: string[], lessonTitle: string): AppThunk =>
  async (dispatch, _getState, { learnService }) => {
    try {
      dispatch(handleLoadingLearnAction());
      if (query.length > 0) {
        const data = await learnService.getData(query.join(','));
        dispatch(handleGetLearnAction(data));
        dispatch(handleStartLearnAction(lessonTitle));
      } else {
        dispatch(handleErrorLearnAction('Lesson contains no kanji'));
      }
    } catch (error: unknown) {
      dispatch(
        handleErrorLearnAction(
          getErrorMessage(error, 'Failed to load lesson data')
        )
      );
    }
  };
