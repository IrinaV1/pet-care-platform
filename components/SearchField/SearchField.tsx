"use client";

import { useState } from "react";
import Button from "../Button/Button";
import css from "./SearchField.module.css";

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
  name = "search",
  value: controlledValue,
  onChange,
  onSearch,
  containerClassName = "",
  className = "",
}: SearchFieldProps) {
  const [localValue, setLocalValue] = useState("");

  const value = controlledValue ?? localValue;

  const handleChange = (newValue: string) => {
    if (onChange) {
      onChange(newValue);
    } else {
      setLocalValue(newValue);
    }
  };

  const handleClear = () => {
    handleChange("");
  };

  const handleSearch = () => {
    onSearch?.(value.trim());
  };

  return (
    <div className={`${css.form} ${containerClassName}`}>
      <input
        type="text"
        name={name}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleSearch();
          }
        }}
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

      <Button type="submit" className={css.searchBtn} onClick={handleSearch}>
        <svg className={css.searchIcon} width={18} height={18}>
          <use href="/icons.svg#icon-search" />
        </svg>
      </Button>
    </div>
  );
}
