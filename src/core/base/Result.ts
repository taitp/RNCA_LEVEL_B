// src/core/base/Result.ts

export class Result<T> {
    public readonly isSuccess: boolean
    public readonly error?: string
    public readonly data?: T
  
    private constructor(isSuccess: boolean, data?: T, error?: string) {
      this.isSuccess = isSuccess
      this.data = data
      this.error = error
    }
  
    static ok<U>(data: U): Result<U> {
      return new Result<U>(true, data)
    }
  
    static fail<U>(error: string): Result<U> {
      return new Result<U>(false, undefined, error)
    }
  }
  