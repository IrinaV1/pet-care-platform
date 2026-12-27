import { User } from "@/types/user";
import { API } from "./api";
import { Friend } from "@/types/friend";
import { NewsParams, NewsResponse } from "@/types/new";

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
export const getFriends = async (): Promise<Friend[]> => {
  const res = await API.get<Friend[]>("/friends");
  return res.data;
};
export const getNews = async ({
  page,
  limit,
  keyword,
}: NewsParams): Promise<NewsResponse> => {
  const res = await API.get<NewsResponse>("/news", {
    params: {
      page,
      limit,
      keyword,
    },
  });
  return res.data;
};
