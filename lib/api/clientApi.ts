import { AxiosError } from "axios";
import { API } from "./api";

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};
export type ApiError = AxiosError<{
  error?: string;
  message?: string; // ✅ Добавили опциональное поле message
}>;

// Называем функцию registerUser, чтобы не путать с register из useForm
export const registerUser = async (payload: RegisterRequest) => {
  const { data } = await API.post("/auth/register", payload);
  return data;
};
