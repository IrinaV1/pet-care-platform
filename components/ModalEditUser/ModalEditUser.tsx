import { yupResolver } from "@hookform/resolvers/yup";
import css from "./ModalEditUser.module.css";
import Image from "next/image";
import { SubmitHandler, useForm } from "react-hook-form";
import { editUserSchema } from "./ModalEditUser.schema";
import { EditUserRequest, User } from "@/types/user";
import { useAuthStore } from "@/lib/store/authStore";
import { editUser } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { useState } from "react";

type EditUserFormValues = {
  name: string;
  email: string;
  avatar: string;
  phone: string;
};
type CloudinaryResponse = {
  secure_url: string;
};
type ModalEditUserProps = {
  user: User;
  onClose: () => void;
};
export default function ModalEditUser({ user, onClose }: ModalEditUserProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EditUserFormValues>({
    resolver: yupResolver(editUserSchema),
    defaultValues: {
      name: user.name ?? "",
      email: user.email ?? "",
      avatar: user.avatar ?? "",
      phone: user.phone ?? "",
    },
  });
  const avatar = watch("avatar");

  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5MB");
      return;
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      toast.error("Cloudinary is not configured");
      return;
    }

    try {
      setIsUploading(true);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result = (await response.json()) as CloudinaryResponse & {
        error?: { message: string };
      };

      if (!response.ok) {
        throw new Error(result.error?.message ?? "Image upload failed");
      }

      setValue("avatar", result.secure_url, {
        shouldValidate: true,
        shouldDirty: true,
      });

      toast.success("Photo uploaded successfully");
    } catch (error) {
      console.error("Avatar upload failed:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to upload photo",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit: SubmitHandler<EditUserFormValues> = async (data) => {
    try {
      const updatedUser = await editUser(data);
      console.log("PATCH response:", updatedUser);
      console.log("Avatar from form:", data.avatar);
      setUser({
        ...user,
        ...updatedUser,
        avatar: updatedUser.avatar ?? data.avatar,
      });
      toast.success("Profile updated successfully");
      onClose();
    } catch (error) {
      let message = "Something went wrong. Please try again.";

      if (isAxiosError(error)) {
        console.error("Backend response:", error.response?.data);

        message =
          error.response?.data?.message ??
          error.response?.data?.error ??
          message;
      }

      toast.error(message);
    }
  };

  return (
    <div className={css.containerModal}>
      <h2 className={css.title}>Edit information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className={css.form}>
        <div className={css.noticeContainer}>
          <Image
            alt="user"
            src={avatar || "/images/friends.jpg"}
            width={80}
            height={80}
            className={css.image}
            unoptimized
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
              accept="image/png,image/jpeg,image/webp,image/gif,image/bmp"
              className={css.fileInput}
              onChange={handleAvatarChange}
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

        <button
          className={css.submitBtn}
          type="submit"
          disabled={isSubmitting || isUploading}
        >
          Save
        </button>
      </form>
    </div>
  );
}
