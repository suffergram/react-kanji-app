import { Loader } from '../../components/shared/loader/loader';
import { LearnMenu } from '../../components/learn/learn-menu/learn-menu';
import { LearnContainer } from '../../components/learn/learn-container/learn-container';
import { QuizContainer } from '../../components/quiz/quiz-container/quiz-container';
import { useAppSelector } from '../../state/hooks';

export function LearnPage() {
  const isLearnOngoing = useAppSelector((state) => state.learnState.isOngoing);
  const isLearnLoading = useAppSelector((state) => state.learnState.isLoading);
  const isQuizOngoing = useAppSelector((state) => state.quizState.isOngoing);
  const isQuizLoading = useAppSelector((state) => state.quizState.isLoading);

  const isLoading = isLearnLoading || isQuizLoading;

  const renderContent = () => {
    if (isQuizOngoing) return <QuizContainer />;
    if (isLearnOngoing) return <LearnContainer />;
    return <LearnMenu />;
  };

  return (
    <>
      {isLoading && <Loader />}
      {renderContent()}
    </>
  );
}
