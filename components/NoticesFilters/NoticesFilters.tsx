"use client";

import { Controller, useForm, useWatch } from "react-hook-form";
import SearchField from "../SearchField/SearchField";
import css from "./NoticesFilters.module.css";

import { yupResolver } from "@hookform/resolvers/yup";
import {
  noticesFiltersSchema,
  NoticesFiltersValues,
} from "./NoticesFilters.schema";

import Select from "react-select";
import LocationIndicators from "./LocationIndicators";
import LocationOptionComponent from "./LocationOption";
import Button from "../Button/Button";
import { getNoticeCategories } from "@/lib/api/clientApi";
import {
  GetNoticesParams,
  NoticeCategoriesResponse,
  NoticeCategory,
} from "@/types/notices";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

type NoticesFiltersProps = {
  setFilters: (filters: GetNoticesParams) => void;
  setCurrentPage: (page: number) => void;
};
export default function NoticesFilters({
  setFilters,
  setCurrentPage,
}: NoticesFiltersProps) {
  const { control, register, reset } = useForm<NoticesFiltersValues>({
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
  const search = useWatch({ control, name: "search" });
  const category = useWatch({ control, name: "category" });
  const sex = useWatch({ control, name: "sex" });
  const species = useWatch({ control, name: "species" });
  const location = useWatch({ control, name: "location" });
  const sortBy = useWatch({ control, name: "sortBy" });
  const { data: categories = [] } = useQuery<NoticeCategoriesResponse>({
    queryKey: ["noticeCategories"],
    queryFn: getNoticeCategories,
  });

  const categoryOptions = [
    { value: "", label: "Show all" },
    ...categories.map((category) => ({
      value: category,
      label: category.charAt(0).toUpperCase() + category.slice(1),
    })),
  ];
  const sexOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ];
  const speciesOptions = [
    { value: "dog", label: "Dog" },
    { value: "cat", label: "Cat" },
  ];
  type LocationOption = {
    value: string;
    label: string;
  };
  const locationOptions: LocationOption[] = [];

  useEffect(() => {
    const params: GetNoticesParams = {
      keyword: search || undefined,
      category: (category || undefined) as GetNoticesParams["category"],
      sex: (sex || undefined) as GetNoticesParams["sex"],
      species: (species || undefined) as GetNoticesParams["species"],
      locationId: location || undefined,
    };

    switch (sortBy) {
      case "popular":
        params.byPopularity = true;
        break;
      case "unpopular":
        params.byPopularity = false;
        break;
      case "cheap":
        params.byPrice = true;
        break;
      case "expensive":
        params.byPrice = false;
        break;
    }

    setCurrentPage(1);
    setFilters(params);
  }, [
    search,
    category,
    sex,
    species,
    location,
    sortBy,
    setFilters,
    setCurrentPage,
  ]);
  return (
    <section>
      <div className="container">
        <form onSubmit={(event) => event.preventDefault()} className={css.form}>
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
                      (option) =>
                        option.value !== "" && option.value === field.value,
                    ) ?? null
                  }
                  onChange={(option) => field.onChange(option?.value ?? "")}
                  onBlur={field.onBlur}
                  isSearchable={false}
                  formatOptionLabel={(option) =>
                    option.value === "" ? (
                      <span className={css.showAllOption}>{option.label}</span>
                    ) : (
                      option.label
                    )
                  }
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
            <Button
              type="button"
              variant="primary"
              className={css.resetButton}
              onClick={() => reset()}
            >
              Reset
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
