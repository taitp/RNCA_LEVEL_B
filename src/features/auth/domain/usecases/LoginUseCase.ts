// src/features/auth/domain/usecases/LoginUseCase.ts
import { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository'
import { User } from '@/features/auth/domain/models/User'

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(identifier: string, password: string): Promise<User> {
    if (!identifier || !password) {
      throw new Error('Identifier and password are required')
    }

    return await this.authRepository.login(identifier, password)
  }
}
