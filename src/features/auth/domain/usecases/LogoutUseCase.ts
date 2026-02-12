// src/features/auth/domain/usecases/LogoutUseCase.ts
import { BaseUseCase } from '@/core/base/BaseUseCase'
import { Result } from '@/core/base/Result'
import { AuthRepository } from '../repositories/AuthRepository'

export class LogoutUseCase extends BaseUseCase<void, void> {
  constructor(private authRepository: AuthRepository) {
    super()
  }

  async execute(): Promise<Result<void>> {
    try {
      await this.authRepository.logout()
      return Result.ok<void>(undefined)
    } catch (error: any) {
      return Result.fail<void>(error.message || 'Logout failed')
    }
  }
}
