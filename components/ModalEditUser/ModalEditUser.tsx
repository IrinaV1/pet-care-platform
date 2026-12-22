import { yupResolver } from "@hookform/resolvers/yup";
import css from "./ModalEditUser.module.css";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { editUserSchema } from "./ModalEditUser.schema";

type EditUserFormValues = {
  name: string;
  email: string;
  avatar: string;
  phone: string;
};
export default function ModalEditUser() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditUserFormValues>({
    resolver: yupResolver(editUserSchema),
    defaultValues: {
      name: "",
      email: "",
      avatar: "",
      phone: "",
    },
  });

  const onSubmit = (data: EditUserFormValues) => {
    console.log(data);
  };

  return (
    <div className={css.containerModal}>
      <h2 className={css.title}>Edit information</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={css.noticeContainer}>
          <Image
            alt="user"
            src="/images/noticeModal.jpg"
            width={80}
            height={80}
            className={css.image}
          />
        </div>

        <label>
          Avatar
          <input
            type="text"
            placeholder="Enter avatar URL"
            {...register("avatar")}
          />
          {errors.avatar && <p>{errors.avatar.message}</p>}
        </label>

        <label>
          Name
          <input
            type="text"
            placeholder="Enter your name"
            {...register("name")}
          />
          {errors.name && <p>{errors.name.message}</p>}
        </label>

        <label>
          Email
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && <p>{errors.email.message}</p>}
        </label>

        <label>
          Phone number
          <input type="tel" placeholder="+380" {...register("phone")} />
          {errors.phone && <p>{errors.phone.message}</p>}
        </label>

        <button type="submit">Go to profile</button>
      </form>
    </div>
  );
}
