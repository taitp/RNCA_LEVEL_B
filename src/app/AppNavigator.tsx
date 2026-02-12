// src/app/AppNavigator.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import MainTabNavigator from './MainTabNavigator';
import AuthNavigator from './AuthNavigator';
import { RootState } from './store';

const AppNavigation = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  return isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />;
};

export default AppNavigation;