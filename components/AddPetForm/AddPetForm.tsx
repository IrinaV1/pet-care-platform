"use client";

import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import Select from "react-select";

import css from "./AddPetForm.module.css";
import { addPetFormSchema, type AddPetFormValues } from "./AddPetForm.schema";
import Button from "../Button/Button";
import Image from "next/image";
export default function AddPetForm() {
  const router = useRouter();

  const speciesOptions = [
    { value: "dog", label: "Dog" },
    { value: "cat", label: "Cat" },
    { value: "bird", label: "Bird" },
    { value: "fish", label: "Fish" },
    { value: "other", label: "Other" },
  ];
  const {
    register,
    control,
    handleSubmit,
    watch,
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

  const onSubmit = (data: AddPetFormValues) => {
    console.log(data);
    // Здесь позже подключим отправку данных на backend.
  };
  const hasPhoto = true;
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
          <svg
            className={`${css.statusIcon} ${css.iconFemale}`}
            aria-hidden="true"
            width={20}
            hanging={20}
          >
            <use href="/icons.svg#icon-female" />
          </svg>
        </li>
        <li className={`${css.item} ${css.itemMale}`}>
          <svg
            className={`${css.statusIcon} ${css.iconMale}`}
            aria-hidden="true"
            width={20}
            hanging={20}
          >
            <use href="/icons.svg#icon-male" />
          </svg>
        </li>
        <li className={`${css.item} ${css.itemOther}`}>
          <svg
            className={`${css.statusIcon} ${css.iconOther}`}
            aria-hidden="true"
            width={20}
            hanging={20}
          >
            <use href="/icons.svg#icon-healthicons" />
          </svg>
        </li>
      </ul>
      <div className={css.wrapperPetPhoto}>
        {hasPhoto ? (
          <Image
            src="/images/notices.jpg"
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
            />
          </div>

          {/* {errors.avatar && (
            <p className={css.error}>{errors.avatar.message}</p>
          )} */}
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
          {errors.title && <p>{errors.title.message}</p>}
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
          {errors.name && <p>{errors.name.message}</p>}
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
            {errors.birthday && <p>{errors.birthday.message}</p>}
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

            {errors.species && <p>{errors.species.message}</p>}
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
