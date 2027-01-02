import axios, { AxiosError } from "axios";
import { cookies } from "next/headers";

export type ApiError = AxiosError<{ error?: string; message?: string }>;

export const api = axios.create({
  baseURL: process.env.API_URL,
});

api.interceptors.request.use(async (config) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
