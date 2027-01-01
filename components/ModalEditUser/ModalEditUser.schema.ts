import * as yup from "yup";

export const editUserSchema = yup.object({
  name: yup.string().default("").required("Name is required"),

  email: yup
    .string()
    .trim()
    .matches(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, {
      message: "Enter a valid email address",
      excludeEmptyString: true,
    })
    .required("Email is required"),

  avatar: yup
    .string()
    .trim()
    .matches(/^https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp|webp)$/, {
      message: "Enter a valid image URL",
      excludeEmptyString: true,
    })
    .required("Avatar URL is required"),
  phone: yup
    .string()
    .trim()
    .matches(/^\+38\d{10}$/, {
      message: "Phone must have format +380XXXXXXXXX",
      excludeEmptyString: true,
    })
    .required("Phone is required"),
});
