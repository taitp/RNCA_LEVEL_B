// src/core/base/BaseUseCase.ts

import { Result } from './Result'

export abstract class BaseUseCase<I, O> {
  abstract execute(input: I): Promise<Result<O>>
}
