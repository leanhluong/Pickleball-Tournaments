import Toast from 'react-native-toast-message';
import { AxiosError } from 'axios';

interface ApiErrorResponse {
  message?: string;
  statusCode?: number;
  errorCode?: string;
  errors?: Record<string, string[]>;
}

export function handleApiError(
  error: unknown,
  fallbackMessage = 'Đã có lỗi xảy ra'
): Record<string, string[]> | null {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiErrorResponse | undefined;

    // Validation errors (400)
    if (error.response?.status === 400 && apiError?.errors) {
      // Return errors object for React Hook Form
      return apiError.errors;
    }

    // Business rule errors (422)
    if (error.response?.status === 422) {
      Toast.show({
        type: 'error',
        text1: apiError?.message || 'Thao tác không hợp lệ',
      });
      return null;
    }

    // Not found (404)
    if (error.response?.status === 404) {
      Toast.show({
        type: 'error',
        text1: apiError?.message || 'Không tìm thấy dữ liệu',
      });
      return null;
    }

    // Rate limit (429)
    if (error.response?.status === 429) {
      Toast.show({
        type: 'error',
        text1: 'Quá nhiều yêu cầu. Vui lòng thử lại sau.',
      });
      return null;
    }

    // Server error (500+)
    if ((error.response?.status ?? 0) >= 500) {
      Toast.show({
        type: 'error',
        text1: 'Lỗi hệ thống. Vui lòng thử lại sau.',
      });
      return null;
    }

    Toast.show({
      type: 'error',
      text1: apiError?.message || fallbackMessage,
    });
    return null;
  }

  // Network error
  Toast.show({
    type: 'error',
    text1: 'Không có kết nối mạng',
  });
  return null;
}
