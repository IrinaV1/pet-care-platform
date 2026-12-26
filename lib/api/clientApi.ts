import { User } from "@/types/user";
import { API, LoginRequest } from "./api";

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export const registerUser = async (data: RegisterRequest): Promise<User> => {
  const res = await API.post<User>("/auth/register", data);
  return res.data;
};
export const getCurrentUser = async (): Promise<User> => {
  const res = await API.get<User>("/users/me");
  return res.data;
};
