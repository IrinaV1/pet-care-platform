import axios, { AxiosError } from "axios";

export type ApiError = AxiosError<{ message?: string; error?: string }>;

export const API = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  withCredentials: true,
});

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type AuthResponse = {
  name: string;
  email: string;
  token: string;
};
