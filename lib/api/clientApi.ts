import {
  CurrentUserResponse,
  EditUserRequest,
  User,
  UserFull,
} from "@/types/user";
import { API, LoginRequest, RegisterRequest } from "./api";
import { Friend } from "@/types/friend";
import { NewsParams, NewsResponse } from "@/types/new";
import {
  GetNoticesParams,
  Location,
  NoticeCategoriesResponse,
  NoticeDetails,
  NoticeSexResponse,
  NoticeSpeciesResponse,
  NoticesResponse,
} from "@/types/notices";
import { AddPetFormValues } from "@/components/AddPetForm/AddPetForm.schema";

export const registerUser = async (data: RegisterRequest): Promise<User> => {
  const res = await API.post<User>("/auth/register", data);
  return res.data;
};
export const loginUser = async (data: LoginRequest): Promise<User> => {
  const res = await API.post<User>("/auth/login", data);
  return res.data;
};
export async function logoutUser(): Promise<void> {
  await API.post("/auth/logout");
}
// export const getCurrentUser = async (): Promise<User> => {
//   const res = await API.get<User>("/users/me");
//   return res.data;
// };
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
export const getNotices = async (
  params: GetNoticesParams,
): Promise<NoticesResponse> => {
  const res = await API.get<NoticesResponse>("/notices", {
    params,
  });
  return res.data;
};

export const getNoticeById = async (id: string): Promise<NoticeDetails> => {
  const res = await API.get<NoticeDetails>(`/notices/${id}`);
  return res.data;
};

export const addNoticeToFavorites = async (id: string): Promise<string[]> => {
  const res = await API.post<string[]>(`/notices/favorites/add/${id}`);
  return res.data;
};
export const removeNoticeFromFavorites = async (
  id: string,
): Promise<string[]> => {
  const res = await API.delete<string[]>(`/notices/favorites/remove/${id}`);
  return res.data;
};
export const getNoticeCategories =
  async (): Promise<NoticeCategoriesResponse> => {
    const res = await API.get<NoticeCategoriesResponse>("/notices/categories");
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
export const getCities = async (keyword: string): Promise<Location[]> => {
  const res = await API.get<Location[]>("/cities", {
    params: { keyword },
  });
  return res.data;
};
// export const getLocations = async (
//   keyword: string,
// ): Promise<GetLocationsResponse> => {
//   const res = await API.get<GetLocationsResponse>("/cities/", {
//     params: { keyword },
//   });
//   console.log("GET NOTICES RESPONSE:", res.data);
//   return res.data;
// };

export const editUser = async (data: EditUserRequest): Promise<User> => {
  const res = await API.patch<User>("/users/current/edit", data);
  return res.data;
};
export const getCurrentUserFull = async (): Promise<UserFull> => {
  const res = await API.get<UserFull>("/users/current/full");
  return res.data;
};
export const getCurrentUser = async (): Promise<CurrentUserResponse> => {
  const res = await API.get<CurrentUserResponse>("/users/current");
  return res.data;
};
export const removePet = async (id: string): Promise<void> => {
  await API.delete(`/users/current/pets/remove/${id}`);
};
export const addPet = async (data: AddPetFormValues): Promise<UserFull> => {
  const { imgUrl, ...petData } = data;

  const res = await API.post<UserFull>("/users/current/pets/add", {
    ...petData,
    imgURL: imgUrl,
  });

  return res.data;
};
