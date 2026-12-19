"use client";

import { Controller, useForm } from "react-hook-form";
import SearchField from "../SearchField/SearchField";
import css from "./NoticesFilters.module.css";
import Select, {
  components,
  type IndicatorsContainerProps,
} from "react-select";

type NoticesFiltersValues = {
  search: string;
  category: string;
  sex: string;
  species: string;
  location: string;
  sortBy: "popular" | "unpopular" | "cheap" | "expensive";
};
type LocationOption = {
  value: string;
  label: string;
};

const locationOptions: LocationOption[] = [];

function LocationIndicators(
  props: IndicatorsContainerProps<LocationOption, false>,
) {
  const hasInput = Boolean(props.selectProps.inputValue);

  return (
    <components.IndicatorsContainer {...props}>
      {hasInput && (
        <button
          type="button"
          className={css.locationClearButton}
          onClick={() =>
            props.selectProps.onInputChange("", {
              action: "input-change",
              prevInputValue: props.selectProps.inputValue,
            })
          }
          aria-label="Clear search"
        >
          <svg className={css.locationClearIcon} width={18} height={18}>
            <use href="/icons.svg#icon-cross-small" />
          </svg>
        </button>
      )}

      <svg className={css.locationSearchIcon} width={18} height={18}>
        <use href="/icons.svg#icon-search" />
      </svg>

      {props.children}
    </components.IndicatorsContainer>
  );
}
export default function NoticesFilters() {
  const { control, register, handleSubmit } = useForm<NoticesFiltersValues>({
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
                className={css.filterInput}
              />
            )}
          />

          {/* Category and gender */}
          <div className={css.selectsRow}>
            <select {...register("category")} className={css.select}>
              <option value="">Category</option>
            </select>

            <select {...register("sex")} className={css.select}>
              <option value="">By gender</option>
            </select>
          </div>

          {/* Pet type */}
          <select {...register("species")} className={css.select}>
            <option value="">By type</option>
          </select>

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
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="unpopular" {...register("sortBy")} />
              <span>Unpopular</span>
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="cheap" {...register("sortBy")} />
              <span>Cheap</span>
            </label>

            <label className={css.sortItem}>
              <input type="radio" value="expensive" {...register("sortBy")} />
              <span>Expensive</span>
            </label>
            {/* </div> */}
          </div>
        </form>
      </div>
    </section>
  );
}
