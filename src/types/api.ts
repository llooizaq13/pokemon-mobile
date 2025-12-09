// Respostas de API
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// Erros de API
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}
