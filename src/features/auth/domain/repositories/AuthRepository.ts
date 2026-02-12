// src/features/auth/domain/repositories/AuthRepository.ts
import { User } from '@/features/auth/domain/models/User'

export interface AuthRepository {
  login(identifier: string, password: string): Promise<User>
  logout(): Promise<void>
  restoreSession(): Promise<boolean>
}
