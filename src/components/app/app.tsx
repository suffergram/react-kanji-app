import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { fetchMe } from '../../state/auth';
import { useAppDispatch } from '../../state/hooks';
import { router } from '../router/app-router';

export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  return <RouterProvider router={router} />;
}
