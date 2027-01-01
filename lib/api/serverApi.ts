// import "server-only";

import { User, UserFull } from "@/types/user";
import { cookies } from "next/headers";
import { API } from "./api";
import { Friend } from "@/types/friend";
import { NewsParams, NewsResponse } from "@/types/new";
import {
  GetLocationsResponse,
  GetNoticesParams,
  NoticeSexResponse,
  NoticeSpeciesResponse,
  NoticesResponse,
} from "@/types/notices";
import { AddPetFormValues } from "@/components/AddPetForm/AddPetForm.schema";

const API_URL = process.env.API_URL;

if (!API_URL) {
  throw new Error("API_URL is not defined");
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string,
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}
export const getServerMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const res = await API.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return res.data;
};
export const getFriends = async (): Promise<Friend[]> => {
  try {
    const res = await API.get<Friend[]>("/friends");
    return res.data;
  } catch (error) {
    console.error("Failed to fetch friends:", error);
    return [];
  }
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
export const getNotices = async (
  params: GetNoticesParams,
): Promise<NoticesResponse> => {
  const res = await API.get<NoticesResponse>("/notices", {
    params,
  });
  return res.data;
};
export const getNoticeSpecies = async (): Promise<NoticeSpeciesResponse> => {
  const res = await API.get<NoticeSpeciesResponse>("/notices/species");
  return res.data;
};
export const getNoticeSex = async (): Promise<NoticeSexResponse> => {
  const res = await API.get<NoticeSexResponse>("/notices/sex");
  return res.data;
};
export const getLocations = async (
  keyword: string,
): Promise<GetLocationsResponse> => {
  const res = await API.get<GetLocationsResponse>("/cities/", {
    params: { keyword },
  });

  return res.data;
};
export const addPetServer = async (
  data: AddPetFormValues,
): Promise<UserFull> => {
  const { imgUrl, ...petData } = data;

  const cookieStore = await cookies();

  const res = await API.post<UserFull>(
    "/users/current/pets/add",
    {
      ...petData,
      imgURL: imgUrl,
    },
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
    },
  );

  return res.data;
};
export const removePetServer = async (id: string): Promise<void> => {
  const cookieStore = await cookies();

  await API.delete(`/users/current/pets/remove/${id}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
};
