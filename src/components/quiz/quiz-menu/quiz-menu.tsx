import { startQuiz } from '../../../state/quiz/quiz-thunks';
import { Button } from '../../shared/button/button';
import { Loader } from '../../shared/loader/loader';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import {
  handleKanjiLevelAction,
  handleVocabLevelAction,
} from '../../../state/quiz';
import { Menu, MenuTitle, StyledSection, StyledSlider } from './style';

export function QuizMenu() {
  const { kanjiLevel, vocabLevel, isLoading } = useAppSelector(
    (state) => state.quizState
  );

  const levels: Record<number, number> = {
    1: 5,
    2: 4,
    3: 3,
    4: 2,
    5: 1,
  };

  const dispatch = useAppDispatch();

  const handleKanjiLevelChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    dispatch(handleKanjiLevelAction(levels[newValue as number]));
  };

  const handleVocabLevelChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    dispatch(handleVocabLevelAction(levels[newValue as number]));
  };

  const handleSubmit = () => {
    dispatch(startQuiz(kanjiLevel, vocabLevel));
  };

  return (
    <StyledSection>
      {isLoading && <Loader />}
      <Menu>
        <MenuTitle>Quiz preferences</MenuTitle>
        <label>
          Kanji N{kanjiLevel}
          <StyledSlider
            min={1}
            max={5}
            step={1}
            value={levels[kanjiLevel]}
            marks
            onChange={handleKanjiLevelChange}
          />
        </label>
        <label>
          Vocab N{vocabLevel}
          <StyledSlider
            min={1}
            max={5}
            step={1}
            value={levels[vocabLevel]}
            marks
            onChange={handleVocabLevelChange}
          />
        </label>
      </Menu>
      <Button value="Start" variant="primary" onClick={handleSubmit} />
    </StyledSection>
  );
}
