import { httpClient, type HttpClient } from '../api/http-client';
import { OPTIONS_AMOUNT, QUIZ_AMOUNT } from '../data/constants/constants';
import type { QuizPoolType } from '../types/quiz-pool-type';

const LESSON_QUIZ_AMOUNT = 10;

export class QuizService {
  private readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  getRandomQuiz(kanjiLevel: number, vocabLevel: number) {
    return this.client.get<QuizPoolType[]>('/vocab', {
      params: {
        random: 'true',
        limit: QUIZ_AMOUNT,
        jlpt: vocabLevel,
        kanjiJlpt: kanjiLevel,
        options: OPTIONS_AMOUNT,
      },
    });
  }

  async getLessonsQuiz(
    kanjiList: string[],
    level: number
  ): Promise<QuizPoolType[]> {
    const data = await this.client.get<QuizPoolType[] | QuizPoolType>(
      '/vocab',
      {
        params: {
          kanji: kanjiList.join(','),
          jlpt: level,
          options: OPTIONS_AMOUNT,
          limit: LESSON_QUIZ_AMOUNT,
        },
      }
    );
    return Array.isArray(data) ? data : [data];
  }
}

export const quizService = new QuizService(httpClient);
