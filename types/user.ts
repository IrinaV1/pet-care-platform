import { Notice } from "./notices";
import { Pet } from "./pet";

export interface User {
  name: string;
  _id: string;
  email: string;
  avatar: string | null;
  phone: string | null;
  noticesFavorites?: Notice[];
  noticesViewed?: Notice[];
  pets?: Pet[];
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
  pets: Pet[];
}
export interface CurrentUserResponse {
  _id: string;
  name: string;
  email: string;
  token: string;
  noticesFavorites: { _id: string }[];
}
