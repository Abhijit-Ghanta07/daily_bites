import { unauthApi, unwrap } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { LoginFormValues } from "../_types/login-types";

export type AuthSession = { token: string; user: AuthUser };

export function loginRequest(values: LoginFormValues) {
  // The backend's field is `identifier` — it accepts email or phone.
  return unwrap<AuthSession>(
    unauthApi.post("/auth/login", { identifier: values.email, password: values.password })
  );
}
