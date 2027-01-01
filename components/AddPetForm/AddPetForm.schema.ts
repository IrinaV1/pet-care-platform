import * as yup from "yup";

export const addPetFormSchema = yup.object({
  title: yup.string().required("Title is required"),
  name: yup.string().required("Pet name is required"),
  imgUrl: yup
    .string()
    .required("Photo URL is required")
    .matches(
      /^https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp|webp)$/,
      "Enter a valid image URL",
    ),
  birthday: yup
    .string()
    .required("Birthday is required")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Use the YYYY-MM-DD format"),

  species: yup.string().required("Species is required"),

  sex: yup.string().required("Please select the pet's sex"),
});

export type AddPetFormValues = yup.InferType<typeof addPetFormSchema>;
