import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from '../../components/dict/search/search';
import { SearchResult } from '../../components/dict/search-result/search-result';
import { Loader } from '../../components/shared/loader/loader';
import { useRowsPerPage } from '../../hooks/use-rows-per-page';
import { fetchSearchData } from '../../state/dict/dict-thunks';
import { handleSetSearchAction } from '../../state/dict/dict-action-creators';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { DictionarySection } from './style';

export function DictPage() {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams(new URLSearchParams());
  const { isLoading } = useAppSelector((state) => state.dictState);
  const rowsPerPage = useRowsPerPage();

  useEffect(() => {
    const search = searchParams.get('search') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1', 10) || 1;
    dispatch(fetchSearchData(search, page, rowsPerPage));
    dispatch(handleSetSearchAction(search));
  }, [searchParams, rowsPerPage]);

  return (
    <DictionarySection>
      {isLoading && <Loader />}
      <Search />
      <SearchResult rowsPerPage={rowsPerPage} />
    </DictionarySection>
  );
}
