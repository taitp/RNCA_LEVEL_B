// src/features/auth/data/AuthRepositoryImpl.ts

import { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository'
import { LoginResponseDto } from '@/features/auth/data/dto/LoginResponseDto'
import { User } from '@/features/auth/domain/models/User'
import { TokenStorage } from '@/core/storage/TokenStorage'
import { store } from '@/app/store'
import { ApiClient } from '@/core/network/ApiClient'

export class AuthRepositoryImpl implements AuthRepository {

  async login(identifier: string, password: string): Promise<User> {
    const response = await store
      .dispatch(
        ApiClient.endpoints.login.initiate({ identifier, password })
      )
      .unwrap()

    const dto = response as LoginResponseDto

    if (!dto.result.authenticated) {
      throw new Error('Authentication failed')
    }

    // Save token
    await TokenStorage.save(dto.result.token)

    // Map DTO -> Domain
    return {
      token: dto.result.token,
      username: dto.result.username,      
      email: dto.result.email,
      roles: dto.result.roles,
      provider: dto.result.provider,
    }
  }

  async logout(): Promise<void> {
    await TokenStorage.clear()
  }

  async restoreSession(): Promise<boolean> {
    const token = await TokenStorage.get()
    return !!token
  }
}
