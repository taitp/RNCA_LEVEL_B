// src/features/auth/domain/usecases/RestoreSessionUseCase.ts
import { BaseUseCase } from '@/core/base/BaseUseCase'
import { Result } from '@/core/base/Result'
import { AuthRepository } from '../repositories/AuthRepository'
import { User } from '../models/User'

export class RestoreSessionUseCase extends BaseUseCase<void, User | null> {
  constructor(private authRepository: AuthRepository) {
    super()
  }

  async execute(): Promise<Result<User | null>> {
    try {
      const user = await this.authRepository.restoreSession()
      return Result.ok(user)
    } catch (error: any) {
      return Result.fail<User | null>(
        error.message || 'Restore session failed'
      )
    }
  }
}
