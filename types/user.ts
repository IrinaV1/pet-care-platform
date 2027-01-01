import { Notice } from "./notices";

export interface User {
  name: string;
  _id: string;
  email: string;
  avatar: string | null;
  phone: string | null;
}
export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};
export type LoginRequest = {
  email: string;
  password: string;
};
export type EditUserRequest = {
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
};
export interface UserFull extends User {
  noticesFavorites: Notice[];
  noticesViewed: Notice[];
}
export interface CurrentUserResponse extends User {
  _id: string;
  name: string;
  email: string;
  token: string;
  noticesFavorites: { _id: string }[];
}
