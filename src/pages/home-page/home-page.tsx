import { QuizContainer } from '../../components/quiz/quiz-container/quiz-container';
import { QuizMenu } from '../../components/quiz/quiz-menu/quiz-menu';
import { useAppSelector } from '../../state/hooks';

export function HomePage() {
  const { isOngoing } = useAppSelector((state) => state.quizState);

  return isOngoing ? <QuizContainer /> : <QuizMenu />;
}
