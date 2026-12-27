export type News = {
  _id: string;
  imgUrl: string;
  title: string;
  text: string;
  date: string;
  url: string;
  id: string;
};

export type NewsParams = {
  page: number;
  limit: number;
  keyword?: string;
};
export type NewsResponse = {
  page: number;
  perPage: number;
  totalPages: number;
  results: News[];
};
