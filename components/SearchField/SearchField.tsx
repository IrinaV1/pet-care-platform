"use client";

import { useEffect } from "react";
import Button from "../Button/Button";
import css from "./SearchField.module.css";
import { useForm } from "react-hook-form";

interface SearchFieldProps {
  placeholder?: string;
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  containerClassName?: string;
  className?: string;
}
interface SearchFormValues {
  search: string;
}
export default function SearchField({
  placeholder = "Search",
  value: controlledValue,
  onChange,
  onSearch,
  containerClassName = "",
  className = "",
}: SearchFieldProps) {
  const { register, handleSubmit, setValue, watch } = useForm<SearchFormValues>(
    {
      defaultValues: {
        search: controlledValue ?? "",
      },
    },
  );

  const value = watch("search");

  useEffect(() => {
    setValue("search", controlledValue ?? "");
  }, [controlledValue, setValue]);

  const handleSearch = (data: SearchFormValues) => {
    onSearch?.(data.search.trim());
  };

  const handleClear = () => {
    setValue("search", "");
    onChange?.("");
  };
  return (
    <div className={`${css.form} ${containerClassName}`}>
      <input
        type="text"
        {...register("search", {
          onChange: (e) => onChange?.(e.target.value),
        })}
        placeholder={placeholder}
        className={`${css.input} ${className}`}
      />
      {value.length > 0 && (
        <Button type="button" className={css.closeBtn} onClick={handleClear}>
          <svg className={css.closeIcon} width={18} height={18}>
            <use href="/icons.svg#icon-cross-small" />
          </svg>
        </Button>
      )}

      <Button
        type="button"
        className={css.searchBtn}
        onClick={handleSubmit(handleSearch)}
      >
        <svg className={css.searchIcon} width={18} height={18}>
          <use href="/icons.svg#icon-search" />
        </svg>
      </Button>
    </div>
  );
}
