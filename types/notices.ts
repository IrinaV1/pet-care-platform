export type NoticeCategory = "sell" | "found" | "free" | "lost";

export type PetSpecies =
  | "dog"
  | "cat"
  | "monkey"
  | "bird"
  | "snake"
  | "turtle"
  | "lizard"
  | "frog"
  | "fish"
  | "ants"
  | "bees"
  | "butterfly"
  | "spider"
  | "scorpion";

export type NoticeSex = "female" | "male" | "multiple" | "unknown";

export interface Notice {
  _id: string;
  species: PetSpecies;
  category: NoticeCategory;
  price?: number;
  title: string;
  name: string;
  birthday: string;
  comment: string;
  sex: NoticeSex;
  location: string;
  imgURL: string;
  popularity: number;
  user: string;
  createdAt: string;
  updatedAt?: string;
}

export interface GetNoticesParams {
  keyword?: string;
  category?: NoticeCategory;
  species?: PetSpecies;
  locationId?: string;
  byDate?: boolean;
  byPrice?: boolean;
  byPopularity?: boolean;
  page?: number;
  limit?: number;
  sex?: NoticeSex;
}
export interface NoticesResponse {
  results: Notice[];
  totalPages: number;
  page: number;
  perPage: number;
}
export type NoticeCategoriesResponse = NoticeCategory[];
export type NoticeSexResponse = NoticeSex[];
export type NoticeSpeciesResponse = PetSpecies[];

export interface Location {
  _id: string;
  useCounty: string;
  stateEn: string;
  cityEn: string;
  countyEn: string;
}

export type GetLocationsResponse = Location[];

export interface NoticeDetails extends Omit<Notice, "location" | "user"> {
  location: {
    _id: string;
    stateEn: string;
    cityEn: string;
  };
  user: {
    _id: string;
    email: string;
    phone: string;
  };
}
