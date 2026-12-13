import {
  handleLoadingDictAction,
  handleGetDictAction,
  handleInitDictAction,
  handleErrorDictAction,
} from './dict-action-creators';
import { SearchDTO } from '../../types/search-dto';
import type { AppThunk } from '../types';
import type { SearchRequestParams } from '../../services';
import { getErrorMessage } from '../../util/get-error-message';

export const fetchSearchData =
  (
    query: string | null,
    page: number,
    limits: Pick<SearchRequestParams, 'kanji' | 'vocab'>
  ): AppThunk =>
  async (dispatch, _getState, { dictService }) => {
    try {
      dispatch(handleLoadingDictAction());
      if (query) {
        const data: SearchDTO = await dictService.getData(query, {
          page,
          ...limits,
        });
        dispatch(handleGetDictAction(data));
      } else {
        dispatch(handleInitDictAction());
      }
    } catch (error: unknown) {
      dispatch(
        handleErrorDictAction(
          getErrorMessage(error, 'Failed to load search data')
        )
      );
    }
  };
