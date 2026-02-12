//src/core/network/types.ts
export interface ApiResponseDto<T> {
    code: number
    message: string
    result: T
    timestamp: string
  }
  