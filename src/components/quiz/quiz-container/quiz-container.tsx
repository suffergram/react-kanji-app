import { useEffect, useMemo, useRef, useState } from 'react';
import { Card } from '../card/card';
import type { AnswerType } from '../../../types/answer-type';
import { QuizResult } from '../quiz-result/quiz-result';
import { Button } from '../../shared/button/button';
import { QuizIndicator } from '../quiz-indicator/quiz-indicator';
import { CARD_TIMER } from '../../../data/constants/constants';
import { CardLoader } from '../card-loader/card-loader';
import { CloseButton } from '../../shared/close-button/close-button';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import {
  handleEndQuizAction,
  handleSubmitAnswerAction,
} from '../../../state/quiz';
import { CardOptions, CardOptionsContainer } from './style';

export function QuizContainer() {
  const { current, isResulting } = useAppSelector((state) => state.quizState);
  const dispatch = useAppDispatch();

  const [pressedOptionId, setPressedOptionId] = useState<number | null>(null);
  const timeoutId = useRef<ReturnType<typeof setTimeout>>();

  const isOptionPressed = pressedOptionId !== null;

  useEffect(() => {
    setPressedOptionId(null);

    return () => {
      clearTimeout(timeoutId.current);
    };
  }, [current]);

  const preparedOptions = useMemo(() => {
    if (!current.data) return [];

    const allOptions = [current.data.question, ...current.data.options];

    return allOptions
      .map((option) => {
        const readings = option.kana.split(';').map((item) => item.trim());
        const displayValue =
          readings[Math.floor(Math.random() * readings.length)];

        return {
          option,
          displayValue,
        };
      })
      .sort(() => Math.random() - 0.5);
  }, [current.data]);

  if (isResulting) {
    return <QuizResult />;
  }

  const handleSubmitOption = (selected: (typeof preparedOptions)[number]) => {
    if (!current.data || isOptionPressed) return;

    setPressedOptionId(selected.option.id);

    const answer: AnswerType = {
      card: current.data.question,
      answer: selected.option,
      isRight: current.data.question.id === selected.option.id,
    };

    timeoutId.current = setTimeout(() => {
      dispatch(handleSubmitAnswerAction(answer));
    }, CARD_TIMER);
  };

  return (
    <>
      <QuizIndicator />
      <CardLoader isOptionPressed={isOptionPressed} />
      <Card
        cardData={current.data?.question}
        kanjiLevels={current.data?.kanji.map((item) => item.jlpt)}
        isOptionPressed={isOptionPressed}
      />
      <CardOptionsContainer>
        <CardOptions>
          {preparedOptions.map((item) => (
            <Button
              key={item.option.id}
              id={item.option.id.toString()}
              type="button"
              value={item.displayValue}
              variant="secondary"
              onClick={() => handleSubmitOption(item)}
              disabled={isOptionPressed}
              success={
                pressedOptionId === item.option.id
                  ? pressedOptionId === current.data?.question.id
                  : undefined
              }
            >
              {item.displayValue}
            </Button>
          ))}
        </CardOptions>
      </CardOptionsContainer>
      <CloseButton onClick={() => dispatch(handleEndQuizAction())} />
    </>
  );
}
