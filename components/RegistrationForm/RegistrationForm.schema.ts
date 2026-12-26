import * as yup from "yup";

export const registrationSchema = yup.object({
  name: yup.string().required("Name is required"),

  email: yup
    .string()
    .required("Email is required")
    .min(3)
    .matches(
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
      "Enter a valid Email",
    ),

  password: yup
    .string()
    .required("Password is required")
    .min(7, "Password must contain at least 7 characters"),

  confirmPassword: yup.string().when("password", {
    is: (password: string) => password?.length >= 7,
    then: (schema) =>
      schema.test(
        "passwords-match",
        "Passwords do not match",
        function (value) {
          if (!value) return true;
          return value === this.parent.password;
        },
      ),
    otherwise: (schema) => schema.optional(),
  }),
});
