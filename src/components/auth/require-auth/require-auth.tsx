import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Loader } from '../../shared/loader/loader';
import { LocationState } from '../../../types/location-state';
import { useAppSelector } from '../../../state/hooks';

export function RequireAuth() {
  const location = useLocation();
  const authState = useAppSelector((state) => state.authState);

  if (authState.status === 'unknown') {
    return <Loader />;
  }

  if (authState.status === 'guest') {
    const state: LocationState = { from: location.pathname };
    return <Navigate to="/login" replace state={state} />;
  }

  return <Outlet />;
}
