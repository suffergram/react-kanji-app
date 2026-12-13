import type { SearchDTO } from '../../types/search-dto';

export enum DictActions {
  HandleLoadingDict = 'HANDLE_LOADING_DICT',
  HandleGetDict = 'HANDLE_GET_DICT',
  HandleInitDict = 'HANDLE_INIT_DICT',
  HandleSetSearch = 'HANDLE_SET_SEARCH',
  HandleError = 'HANDLE_ERROR_DICT',
}

export const handleLoadingDictAction = () => ({
  type: DictActions.HandleLoadingDict,
});

export const handleGetDictAction = (data: SearchDTO) => ({
  type: DictActions.HandleGetDict,
  payload: data,
});

export const handleInitDictAction = () => ({
  type: DictActions.HandleInitDict,
});

export const handleSetSearchAction = (data: string) => ({
  type: DictActions.HandleSetSearch,
  payload: data,
});

export const handleErrorDictAction = (data: string) => ({
  type: DictActions.HandleError,
  payload: data,
});
