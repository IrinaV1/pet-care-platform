"use client";

import { Controller, useForm } from "react-hook-form";
import SearchField from "../SearchField/SearchField";
import css from "./NoticesFilters.module.css";

import { yupResolver } from "@hookform/resolvers/yup";
import {
  noticesFiltersSchema,
  NoticesFiltersValues,
} from "./NoticesFilters.schema";
import LocationIndicators from "./LocationIndicators";
import Select from "react-select";
import type { LocationOption } from "./LocationIndicators";
import LocationOptionComponent from "./LocationOption";

const categoryOptions = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
];

const sexOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];
const speciesOptions = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
];
const locationOptions: LocationOption[] = [];

export default function NoticesFilters() {
  const { control, register, handleSubmit } = useForm<NoticesFiltersValues>({
    resolver: yupResolver(noticesFiltersSchema),
    defaultValues: {
      search: "",
      category: "",
      sex: "",
      species: "",
      location: "",
      sortBy: "popular",
    },
  });

  const onSubmit = (data: NoticesFiltersValues) => {
    console.log(data);
  };

  return (
    <section>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)} className={css.form}>
          <Controller
            name="search"
            control={control}
            render={({ field }) => (
              <SearchField
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                containerClassName={css.searchField}
                className={css.filterInput}
              />
            )}
          />

          {/* Category and gender */}
          <div className={css.selectsRow}>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select
                  instanceId="category-select"
                  className={css.select}
                  classNamePrefix="filter"
                  placeholder="Category"
                  options={categoryOptions}
                  value={
                    categoryOptions.find(
                      (option) => option.value === field.value,
                    ) ?? null
                  }
                  onChange={(option) => field.onChange(option?.value ?? "")}
                  onBlur={field.onBlur}
                  isSearchable={false}
                />
              )}
            />

            <Controller
              name="sex"
              control={control}
              render={({ field }) => (
                <Select
                  instanceId="sex-select"
                  className={css.select}
                  classNamePrefix="filter"
                  placeholder="By gender"
                  options={sexOptions}
                  value={
                    sexOptions.find((option) => option.value === field.value) ??
                    null
                  }
                  onChange={(option) => field.onChange(option?.value ?? "")}
                  onBlur={field.onBlur}
                  isSearchable={false}
                />
              )}
            />
          </div>

          {/* Pet type */}
          <Controller
            name="species"
            control={control}
            render={({ field }) => (
              <Select
                instanceId="species-select"
                className={`${css.select} ${css.speciesSelect}`}
                classNamePrefix="filter"
                placeholder="By type"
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

          {/* Location */}
          <Controller
            name="location"
            control={control}
            render={({ field }) => (
              <Select<LocationOption, false>
                instanceId="location-select"
                className={css.locationSelect}
                classNamePrefix="location"
                placeholder="Location"
                options={locationOptions}
                value={
                  locationOptions.find(
                    (option) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? "")}
                isClearable
                isSearchable
                components={{
                  IndicatorsContainer: LocationIndicators,
                  Option: LocationOptionComponent,
                }}
              />
            )}
          />

          <div className={css.line}></div>

          {/* Sorting */}
          <div className={css.sortSection}>
            {/* <div className={css.sortList}> */}
            <label className={css.sortItem}>
              <input type="radio" value="popular" {...register("sortBy")} />
              <span>Popular</span>
              <svg className={css.sortIcon} width={18} height={18}>
                <use href="/icons.svg#icon-cross-small" />
              </svg>
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="unpopular" {...register("sortBy")} />
              <span>Unpopular</span>
              <svg className={css.sortIcon} width={18} height={18}>
                <use href="/icons.svg#icon-cross-small" />
              </svg>
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="cheap" {...register("sortBy")} />
              <span>Cheap</span>
              <svg className={css.sortIcon} width={18} height={18}>
                <use href="/icons.svg#icon-cross-small" />
              </svg>
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="expensive" {...register("sortBy")} />
              <span>Expensive</span>
              <svg className={css.sortIcon} width={18} height={18}>
                <use href="/icons.svg#icon-cross-small" />
              </svg>
            </label>
          </div>
        </form>
      </div>
    </section>
  );
}
