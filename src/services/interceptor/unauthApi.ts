import axios from "axios";

// For endpoints that don't require a session (login, register). No token is
// attached and a 401 here is a normal "wrong credentials" response, not a
// reason to redirect.
export const unauthApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
