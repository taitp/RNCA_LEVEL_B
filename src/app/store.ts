import { configureStore } from '@reduxjs/toolkit'
import { ApiClient } from '@/core/network/ApiClient'
import authReducer from '@/features/auth/presentation/state/authSlice'

export const store = configureStore({
  reducer: {
    [ApiClient.reducerPath]: ApiClient.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ApiClient.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
