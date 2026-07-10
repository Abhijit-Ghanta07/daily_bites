import type { LoginFormValues } from "../_types/login-types";

/**
 * TODO: replace with a real API call (axios) once the auth endpoint exists.
 */
export async function loginRequest(values: LoginFormValues) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, email: values.email };
}
