import { yupResolver } from "@hookform/resolvers/yup";
import css from "./ModalEditUser.module.css";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { editUserSchema } from "./ModalEditUser.schema";

type UserData = {
  name: string;
  email: string;
  avatar: string | null;
  phone: string;
};

type EditUserFormValues = {
  name: string;
  email: string;
  avatar: string;
  phone: string;
};

type ModalEditUserProps = {
  user: UserData;
};
export default function ModalEditUser({ user }: ModalEditUserProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditUserFormValues>({
    resolver: yupResolver(editUserSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      avatar: user.avatar ?? "",
      phone: user.phone,
    },
  });

  const onSubmit = (data: EditUserFormValues) => {
    console.log(data);
  };

  return (
    <div className={css.containerModal}>
      <h2 className={css.title}>Edit information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className={css.form}>
        <div className={css.noticeContainer}>
          <Image
            alt="user"
            src="/images/noticeModal.jpg"
            width={80}
            height={80}
            className={css.image}
          />
        </div>

        <div className={css.avatarField}>
          <label htmlFor="avatar" className={css.visuallyHidden}>
            Avatar
          </label>

          <div className={css.avatarInputWrapper}>
            <input
              className={css.inputAvatar}
              id="avatar"
              type="text"
              placeholder="Enter avatar URL"
              {...register("avatar")}
            />

            <label htmlFor="avatarUpload" className={css.uploadBtn}>
              Upload photo
              <svg className={css.iconUpload} width="18" height="18">
                <use href="/icons.svg#icon-upload-cloud" />
              </svg>
            </label>

            <input
              id="avatarUpload"
              type="file"
              accept="image/*"
              className={css.fileInput}
            />
          </div>

          {errors.avatar && (
            <p className={css.error}>{errors.avatar.message}</p>
          )}
        </div>

        <div className={css.fieldGroup}>
          <label htmlFor="name" className={css.visuallyHidden}>
            Name
          </label>
          <input
            className={css.input}
            id="name"
            type="text"
            placeholder="Enter your name"
            {...register("name")}
          />
          {errors.name && <p className={css.error}>{errors.name.message}</p>}
        </div>

        <div className={css.fieldGroup}>
          <label htmlFor="email" className={css.visuallyHidden}>
            Email
          </label>
          <input
            className={css.input}
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && <p className={css.error}>{errors.email.message}</p>}
        </div>

        <div className={css.fieldGroup}>
          <label htmlFor="phone" className={css.visuallyHidden}>
            Phone number
          </label>
          <input
            className={css.input}
            id="phone"
            type="tel"
            placeholder="+380"
            {...register("phone")}
          />
          {errors.phone && <p className={css.error}>{errors.phone.message}</p>}
        </div>

        <button className={css.submitBtn} type="submit">
          Go to profile
        </button>
      </form>
    </div>
  );
}
