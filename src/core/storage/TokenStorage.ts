// src/core/storage/TokenStorage.ts

import AsyncStorage from '@react-native-async-storage/async-storage'

const TOKEN_KEY = 'access_token'

export class TokenStorage {
  static async save(token: string) {
    await AsyncStorage.setItem(TOKEN_KEY, token)
  }

  static async get(): Promise<string | null> {
    return await AsyncStorage.getItem(TOKEN_KEY)
  }

  static async clear() {
    await AsyncStorage.removeItem(TOKEN_KEY)
  }
}
