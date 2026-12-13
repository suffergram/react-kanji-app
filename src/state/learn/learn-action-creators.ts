import type { KanjiType } from '../../types/kanji-type';
import type { LessonsDTO } from '../../types/lessons-dto';

export enum LearnActions {
  HandleStartLearn = 'HANDLE_START_LEARN',
  HandleEndLearn = 'HANDLE_END_LEARN',
  HandleGetLearn = 'HANDLE_GET_LEARN',
  HandleGetLessons = 'HANDLE_GET_LESSONS',
  HandleLoading = 'HANDLE_LOADING_LEARN',
  HandleError = 'HANDLE_ERROR_LEARN',
}

export const handleLoadingLearnAction = () => ({
  type: LearnActions.HandleLoading,
});

export const handleGetLearnAction = (data: KanjiType[]) => ({
  type: LearnActions.HandleGetLearn,
  payload: data,
});

export const handleGetLessonsAction = (data: LessonsDTO) => ({
  type: LearnActions.HandleGetLessons,
  payload: data,
});

export const handleStartLearnAction = (data: string) => ({
  type: LearnActions.HandleStartLearn,
  payload: data,
});

export const handleEndLearnAction = () => ({
  type: LearnActions.HandleEndLearn,
});

export const handleErrorLearnAction = (data: string) => ({
  type: LearnActions.HandleError,
  payload: data,
});
