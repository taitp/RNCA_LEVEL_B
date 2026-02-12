// src/core/di/container.ts
import { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository'
import { AuthRepositoryImpl } from '@/features/auth/data/AuthRepositoryImpl'
import { LoginUseCase } from '@/features/auth/domain/usecases/LoginUseCase'
import { LogoutUseCase } from '@/features/auth/domain/usecases/LogoutUseCase'
import { RestoreSessionUseCase } from '@/features/auth/domain/usecases/RestoreSessionUseCase'

class Container {
  private static authRepository: AuthRepository = new AuthRepositoryImpl()

  static loginUseCase = new LoginUseCase(this.authRepository)
  static logoutUseCase = new LogoutUseCase(this.authRepository)
  static restoreSessionUseCase = new RestoreSessionUseCase(
    this.authRepository
  )
}

export default Container
