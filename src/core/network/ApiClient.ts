// src/core/network/ApiClient.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { ENV } from '@/core/config/env'
import { LoginResponseDto } from '@/features/auth/data/dto/LoginResponseDto'

export const ApiClient = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: ENV.API_URL,
  }),
  endpoints: (builder) => ({
    login: builder.mutation<
      LoginResponseDto,
      { identifier: string; password: string }
    >({
      query: (body) => ({
        url: '/idata/auth/token/local',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useLoginMutation } = ApiClient
