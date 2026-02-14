import { baseApi } from '../../shared/utils/api';
import type { User, LoginCredentials, RegisterPayload } from '../../shared/types/models';

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        data: credentials,
      }),
    }),
    register: builder.mutation<AuthResponse, RegisterPayload>({
      query: (payload) => ({
        url: '/auth/register',
        method: 'POST',
        data: payload,
      }),
    }),
    getProfile: builder.query<User, void>({
      query: () => ({ url: '/auth/profile' }),
      providesTags: ['Auth'],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetProfileQuery } = authApi;
