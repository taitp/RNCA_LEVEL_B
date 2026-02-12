//src/core/network/NetworkService.ts
import NetInfo from '@react-native-community/netinfo'

export class NetworkService {
  static async isConnected(): Promise<boolean> {
    const state = await NetInfo.fetch()
    return !!state.isConnected && !!state.isInternetReachable
  }
}
