//src/features/auth/data/dto/LoginResponseDto.ts
export interface LoginResponseDto {
  code: number
  message: string
  result: {
    authenticated: boolean
    token: string
    username: string
    email: string
    roles: string[]
    provider: string
  }
  timestamp: string
}