import { useEffect } from 'react';
import {
  fetchLessonData,
  fetchLessons,
} from '../../../state/learn/learn-thunks';
import type { LessonItem } from '../../../types/lesson-item';
import type { LessonsDTO } from '../../../types/lessons-dto';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import {
  KanjiPreview,
  LessonCard,
  LessonGrid,
  LessonNumber,
  LessonTitle,
  LevelSection,
  Levels,
  LevelTitle,
} from './style';

const levels: Array<{ key: keyof LessonsDTO; name: string }> = [
  { key: 'n5', name: 'N5' },
  { key: 'n4', name: 'N4' },
  { key: 'n3', name: 'N3' },
  { key: 'n2', name: 'N2' },
  { key: 'n1', name: 'N1' },
];

export function LearnMenu() {
  const dispatch = useAppDispatch();
  const lessons = useAppSelector((state) => state.learnState.lessons);

  useEffect(() => {
    if (!lessons) {
      dispatch(fetchLessons());
    }
  }, [dispatch, lessons]);

  const lessonStartHandler = (item: LessonItem) => () => {
    dispatch(
      fetchLessonData(item.data, `Lesson ${item.id + 1}: ${item.description}`)
    );
  };

  return (
    <Levels>
      {lessons &&
        levels.map((level) => {
          const items = lessons[level.key];

          if (!items || items.length === 0) return null;

          return (
            <LevelSection key={level.key}>
              <LevelTitle>{level.name}</LevelTitle>
              <LessonGrid>
                {items.map((item) => (
                  <LessonCard key={item.id} onClick={lessonStartHandler(item)}>
                    <LessonNumber>Lesson {item.id + 1}</LessonNumber>
                    <LessonTitle>{item.description}</LessonTitle>
                    <KanjiPreview>{item.data.join(' ')}</KanjiPreview>
                  </LessonCard>
                ))}
              </LessonGrid>
            </LevelSection>
          );
        })}
    </Levels>
  );
}
