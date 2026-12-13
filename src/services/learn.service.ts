import { httpClient, type HttpClient } from '../api/http-client';
import type { KanjiType } from '../types/kanji-type';
import type { LessonsDTO } from '../types/lessons-dto';
import type { VocabLessonDTO } from '../types/vocab-lesson-dto';

export class LearnService {
  private readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  getData(query: string) {
    return this.client.get<KanjiType[]>('/kanji', {
      params: { kanji: query },
    });
  }

  getLessons() {
    return this.client.get<LessonsDTO>('/lessons');
  }

  getPilotLesson() {
    return this.client.get<VocabLessonDTO>('/lessons/pilot-nature');
  }
}

export const learnService = new LearnService(httpClient);
