import type { ApiError } from '../types/api.types';

export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    return error.data.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    'data' in error
  );
}
