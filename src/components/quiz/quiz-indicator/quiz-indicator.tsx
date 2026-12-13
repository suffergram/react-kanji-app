import {
  CheckedPoint,
  CurrentPoint,
  IndicatorContainer,
  UnheckedPoint,
} from './style';
import { useAppSelector } from '../../../state/hooks';

type IndicatorPoint = 'checked' | 'current' | 'unchecked';

export function QuizIndicator() {
  const { amount, current } = useAppSelector((state) => state.quizState);

  const points: Array<IndicatorPoint> = [];

  for (let i = 0; i < amount; i += 1) {
    if (current.id === i) points.push('current');
    else if (current.id > i) points.push('checked');
    else points.push('unchecked');
  }

  return (
    <IndicatorContainer $amount={points.length}>
      {points.map((point, index) => {
        switch (point) {
          case 'current':
            return <CurrentPoint key={index} />;
          case 'checked':
            return <CheckedPoint key={index} />;
          default:
            return <UnheckedPoint key={index} />;
        }
      })}
    </IndicatorContainer>
  );
}
