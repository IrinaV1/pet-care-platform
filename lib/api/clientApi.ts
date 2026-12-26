import { AxiosError } from "axios";
import { API } from "./api";

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export const registerUser = async (payload: RegisterRequest) => {
  const { data } = await API.post("/auth/register", payload);
  return data;
};
