//src/core/config/env.ts
import { Platform } from 'react-native'

const LOCAL_HOST =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:9090'
    : 'http://localhost:9090'

export const ENV = {
  API_URL: LOCAL_HOST,
}