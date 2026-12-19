import * as yup from "yup";
export const noticesFiltersSchema = yup.object({
  search: yup.string().default(""),
  category: yup.string().default(""),
  sex: yup.string().default(""),
  species: yup.string().default(""),
  location: yup.string().default(""),
  sortBy: yup
    .mixed<"popular" | "unpopular" | "cheap" | "expensive">()
    .oneOf(["popular", "unpopular", "cheap", "expensive"])
    .required(),
});

export type NoticesFiltersValues = yup.InferType<typeof noticesFiltersSchema>;
