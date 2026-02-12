//src/features/auth/presentation/viewmodels/useAuthViewModel.ts
import { useDispatch } from 'react-redux';
import { useMemo } from 'react';
import { AppDispatch } from '@/app/store';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
} from '@/features/auth/presentation/state/authSlice';
import { LoginUseCase } from '@/features/auth/domain/usecases/LoginUseCase';
import { AuthRepositoryImpl } from '@/features/auth/data/AuthRepositoryImpl';
import { NetworkService } from '@/core/network/NetworkService';

export const useAuthViewModel = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Dependency Injection (Level B style)
  const loginUseCase = useMemo(() => {
    const repository = new AuthRepositoryImpl();
    return new LoginUseCase(repository);
  }, []);

  const login = async (identifier: string, password: string) => {
    try {
      dispatch(loginStart());
      const isOnline = await NetworkService.isConnected();
      if (!isOnline) {
        dispatch(loginFailure('No internet connection'));
        return;
      }
      const user = await loginUseCase.execute(identifier, password);
      dispatch(loginSuccess(user));
    } catch (error: any) {
      dispatch(loginFailure(error?.message ?? 'Network error'));
    }
  };

  const logout = () => {
    console.log('LOGOUT CLICK');
    dispatch(logoutAction());
  };

  return {
    login,
    logout,
  };
};
