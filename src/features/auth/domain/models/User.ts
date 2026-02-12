//src/features/auth/domain/models/User.ts
export interface User {
    username: string
    email: string
    roles: string[]
    token: string
    provider: string
  }
  