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

export default function SearchField({
  placeholder = "Search",
  value = "",
  onChange,
  onSearch,
  containerClassName = "",
  className = "",
}: SearchFieldProps) {
  const handleClear = () => {
    onChange?.("");
  };

  return (
    <div className={`${css.form} ${containerClassName}`}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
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
        onClick={() => onSearch?.(value.trim())}
      >
        <svg className={css.searchIcon} width={18} height={18}>
          <use href="/icons.svg#icon-search" />
        </svg>
      </Button>
    </div>
  );
}
