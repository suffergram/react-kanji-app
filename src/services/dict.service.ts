import { httpClient, type HttpClient } from '../api/http-client';
import type { SearchDTO } from '../types/search-dto';

export type SearchRequestParams = {
  page: number;
  kanji: number;
  vocab: number;
};

export class DictService {
  private readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  getData(query: string, { page, kanji, vocab }: SearchRequestParams) {
    return this.client.get<SearchDTO>(`/search/${encodeURIComponent(query)}`, {
      params: {
        page,
        limitKanji: kanji,
        limitVocab: vocab,
      },
    });
  }
}

export const dictService = new DictService(httpClient);
