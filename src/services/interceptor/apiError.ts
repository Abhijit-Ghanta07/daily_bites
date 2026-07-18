import axios from "axios";

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

// The backend always wraps responses as { success, statusCode, message, data, pagination, timestamp }.
export type ApiEnvelope<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  pagination: unknown;
};

// Strips the backend's response envelope down to just `data`, and normalizes
// failures (network errors or !success) into a single ApiError shape.
export async function unwrap<T>(promise: Promise<{ data: ApiEnvelope<T> }>): Promise<T> {
  try {
    const response = await promise;
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data) {
      const envelope = error.response.data as Partial<ApiEnvelope<unknown>>;
      throw new ApiError(envelope.message ?? error.message, error.response.status ?? 500);
    }
    throw new ApiError(error instanceof Error ? error.message : "network error", 0);
  }
}
