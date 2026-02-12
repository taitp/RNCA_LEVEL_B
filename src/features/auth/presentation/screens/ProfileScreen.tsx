//src/features/auth/presentation/screens/ProfileScreen.tsx
import React from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/app/store'
import { logout } from '@/features/auth/presentation/state/authSlice'
import Container from '@/core/di/container'

const ProfileScreen = () => {
  const dispatch = useDispatch()
  const user = useSelector((state: RootState) => state.auth.user)

  const handleLogout = async () => {
    const useCase = Container.logoutUseCase
    await useCase.execute()

    dispatch(logout())
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text>Username: {user?.username}</Text>
      <Text>Email: {user?.email}</Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
})
