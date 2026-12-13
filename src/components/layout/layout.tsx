import { Outlet } from 'react-router-dom';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { useAppSelector } from '../../state/hooks';
import { StyledMain } from './style';

export function Layout() {
  const state = useAppSelector((state) => state);

  const main = (
    <StyledMain>
      <Outlet />
    </StyledMain>
  );

  if (state.quizState.isOngoing || state.learnState.isOngoing) return main;

  return (
    <>
      <Header />
      {main}
      <Footer />
    </>
  );
}
