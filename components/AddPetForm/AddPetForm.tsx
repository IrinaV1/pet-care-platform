"use client";

import { useQuery } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import Select from "react-select";

import css from "./AddPetForm.module.css";
import { addPetFormSchema, type AddPetFormValues } from "./AddPetForm.schema";
import Button from "../Button/Button";
import Image from "next/image";
import { useAuthStore } from "@/lib/store/authStore";
import { addPet, getNoticeSpecies } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { ChangeEvent, useState } from "react";
import { NoticeSpeciesResponse } from "@/types/notices";

export default function AddPetForm() {
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const { data: types = [] } = useQuery<NoticeSpeciesResponse>({
    queryKey: ["noticeSpecies"],
    queryFn: getNoticeSpecies,
  });

  const speciesOptions = types.map((type) => ({
    value: type,
    label: type.charAt(0).toUpperCase() + type.slice(1),
  }));
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AddPetFormValues>({
    resolver: yupResolver(addPetFormSchema),
    defaultValues: {
      title: "",
      name: "",
      imgUrl: "",
      birthday: "",
      species: "",
      sex: "",
    },
  });
  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      toast.error("Cloudinary configuration is missing");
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

      if (!response.ok) {
        throw new Error("Photo upload failed");
      }

      const result: { secure_url: string } = await response.json();

      setValue("imgUrl", result.secure_url, {
        shouldValidate: true,
        shouldDirty: true,
      });

      toast.success("Photo uploaded successfully");
    } catch {
      toast.error("Failed to upload photo");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };
  const onSubmit = async (data: AddPetFormValues) => {
    try {
      const updatedUser = await addPet(data);
      console.log("ADDED PET:", updatedUser);
      console.log("PETS:", updatedUser.pets);

      setUser(updatedUser);
      toast.success("Pet added successfully");
      router.push("/profile");
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to add pet");
      } else {
        toast.error("Something went wrong");
      }
    }
  };
  const imageUrl = watch("imgUrl");
  const handleBack = () => {
    router.push("/profile");
  };
  const birthday = watch("birthday");
  return (
    <div className={css.addPetFormCard}>
      <div className={css.wrapperTitle}>
        <h1 className={css.title}>Add my pet /</h1>
        <p className={css.text}>Personal details</p>
      </div>
      <ul className={css.listIcons}>
        <li className={`${css.item} ${css.itemFemale}`}>
          <label>
            <input
              type="radio"
              value="female"
              className={css.visuallyHidden}
              {...register("sex")}
            />
            <svg
              className={`${css.statusIcon} ${css.iconFemale}`}
              width="20"
              height="20"
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-female" />
            </svg>
          </label>
        </li>
        <li className={`${css.item} ${css.itemMale}`}>
          <label>
            <input
              type="radio"
              value="male"
              className={css.visuallyHidden}
              {...register("sex")}
            />
            <svg
              className={`${css.statusIcon} ${css.iconMale}`}
              width="20"
              height="20"
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-male" />
            </svg>
          </label>
        </li>
        <li className={`${css.item} ${css.itemOther}`}>
          <label>
            <input
              type="radio"
              value="unknown"
              className={css.visuallyHidden}
              {...register("sex")}
            />
            <svg
              className={`${css.statusIcon} ${css.iconOther}`}
              width="20"
              height="20"
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-healthicons" />
            </svg>
          </label>
        </li>
      </ul>
      {errors.sex && <p className={css.error}>{errors.sex.message}</p>}
      <div className={css.wrapperPetPhoto}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt="Pet photo preview"
            width={86}
            height={86}
            unoptimized
            className={css.petPhoto}
          />
        ) : (
          <svg
            className={css.petIcon}
            aria-hidden="true"
            width={34}
            height={34}
          >
            <use href="/icons.svg#icon-footprint" />
          </svg>
        )}
      </div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={css.form}>
        <div className={css.avatarField}>
          <label htmlFor="avatar" className={css.visuallyHidden}>
            Avatar
          </label>

          <div className={css.avatarInputWrapper}>
            <input
              className={css.inputAvatar}
              id="avatar"
              type="text"
              placeholder="Enter URL"
              {...register("imgUrl")}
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
              onChange={handlePhotoUpload}
              disabled={isUploading}
            />
          </div>

          {errors.imgUrl && (
            <p className={css.error}>{errors.imgUrl.message}</p>
          )}
        </div>

        <div className={css.fieldGroup}>
          <label className={css.visuallyHidden} htmlFor="title">
            Title
          </label>
          <input
            className={css.input}
            id="title"
            type="text"
            placeholder="Title"
            {...register("title")}
          />
          {errors.title && <p className={css.error}>{errors.title.message}</p>}
        </div>

        <div className={css.fieldGroup}>
          <label className={css.visuallyHidden} htmlFor="name">
            Pet name
          </label>
          <input
            className={css.input}
            id="name"
            type="text"
            placeholder="Pet's Name"
            {...register("name")}
          />
          {errors.name && <p className={css.error}>{errors.name.message}</p>}
        </div>

        <div className={css.rowFields}>
          <div className={css.fieldGroup}>
            <label className={css.visuallyHidden} htmlFor="birthday">
              Birthday
            </label>
            <div className={css.dateInputWrapper}>
              <input
                className={`${css.input} ${css.dateInput}`}
                id="birthday"
                type="date"
                {...register("birthday")}
              />

              <span
                className={`${css.dateText} ${
                  !birthday ? css.dateTextPlaceholder : ""
                }`}
              >
                {birthday || "00.00.0000"}
              </span>

              <svg
                className={css.calendarIcon}
                width="18"
                height="18"
                aria-hidden="true"
              >
                <use href="/icons.svg#icon-calendar" />
              </svg>
            </div>
            {errors.birthday && (
              <p className={css.error}>{errors.birthday.message}</p>
            )}
          </div>

          <div className={css.fieldGroup}>
            <label className={css.visuallyHidden} htmlFor="species">
              Species
            </label>

            <Controller
              name="species"
              control={control}
              render={({ field }) => (
                <Select
                  instanceId="species-select"
                  inputId="species"
                  className={css.select}
                  classNamePrefix="filter"
                  placeholder="Type of pet"
                  options={speciesOptions}
                  value={
                    speciesOptions.find(
                      (option) => option.value === field.value,
                    ) ?? null
                  }
                  onChange={(option) => field.onChange(option?.value ?? "")}
                  onBlur={field.onBlur}
                  isSearchable={false}
                />
              )}
            />

            {errors.species && (
              <p className={css.error}>{errors.species.message}</p>
            )}
          </div>
        </div>

        <div className={css.wrapperBtn}>
          <Button className={css.backBtn} type="button" onClick={handleBack}>
            Back
          </Button>

          <Button className={css.submitBtn} type="submit">
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
}
