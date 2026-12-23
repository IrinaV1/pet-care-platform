"use client";

import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import Select from "react-select";

import css from "./AddPetForm.module.css";
import { addPetFormSchema, type AddPetFormValues } from "./AddPetForm.schema";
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

  const handleBack = () => {
    router.push("/profile");
  };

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
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" type="text" {...register("title")} />
          {errors.title && <p>{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor="name">Pet name</label>
          <input id="name" type="text" {...register("name")} />
          {errors.name && <p>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="imgUrl">Photo URL</label>
          <input id="imgUrl" type="url" {...register("imgUrl")} />
          {errors.imgUrl && <p>{errors.imgUrl.message}</p>}
        </div>

        <div>
          <label htmlFor="birthday">Birthday</label>
          <input id="birthday" type="date" {...register("birthday")} />
          {errors.birthday && <p>{errors.birthday.message}</p>}
        </div>

        <div>
          <label htmlFor="species">Species</label>

          <Controller
            name="species"
            control={control}
            render={({ field }) => (
              <Select
                inputId="species"
                options={speciesOptions}
                placeholder="Select species"
                value={
                  speciesOptions.find(
                    (option) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? "")}
                onBlur={field.onBlur}
                ref={field.ref}
              />
            )}
          />

          {errors.species && <p>{errors.species.message}</p>}
        </div>

        <fieldset>
          <legend>Sex</legend>

          <label>
            <input type="radio" value="male" {...register("sex")} />
            Male
          </label>

          <label>
            <input type="radio" value="female" {...register("sex")} />
            Female
          </label>

          {errors.sex && <p>{errors.sex.message}</p>}
        </fieldset>

        <button type="button" onClick={handleBack}>
          Back
        </button>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
