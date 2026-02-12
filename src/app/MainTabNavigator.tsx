//src/app/MainTabNavigator.tsx
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@/features/auth/presentation/screens/HomeScreen';
import PostScreen from '@/features/auth/presentation/screens/PostScreen';
import SettingScreen from '@/features/auth/presentation/screens/SettingScreen';
import ProfileScreen from '@/features/auth/presentation/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const getTabBarIcon =
  (routeName: string) =>
  ({ color, size }: { color: string; size: number }) => {
    let iconName = 'circle';

    switch (routeName) {
      case 'home':
        iconName = 'home';
        break;
      case 'posts':
        iconName = 'list';
        break;
      case 'profile':
        iconName = 'user';
        break;
      case 'setting':
        iconName = 'gear';
        break;
    }

    return <Icon name={iconName} color={color} size={size} />;
  };

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: getTabBarIcon(route.name),
        tabBarActiveTintColor: '#39B780',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="home" component={HomeScreen} />
      <Tab.Screen name="posts" component={PostScreen} />
      <Tab.Screen name="profile" component={ProfileScreen} />
      <Tab.Screen name="setting" component={SettingScreen} />
    </Tab.Navigator>

  );
};

export default MainTabNavigator;
