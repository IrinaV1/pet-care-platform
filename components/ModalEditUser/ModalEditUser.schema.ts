import * as yup from "yup";

export const editUserSchema = yup.object({
  name: yup.string().required("Name is required"),

  email: yup
    .string()
    .matches(
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
      "Enter a valid email address",
    )
    .required("Email is required"),

  avatar: yup
    .string()
    .matches(
      /^https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp|webp)$/,
      "Enter a valid image URL",
    )
    .required("Avatar URL is required"),

  phone: yup
    .string()
    .matches(/^\+38\d{10}$/, "Phone must have format +380XXXXXXXXX")
    .required("Phone is required"),
});
