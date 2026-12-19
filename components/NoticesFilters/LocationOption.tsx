"use client";

import { components, type OptionProps } from "react-select";

import type { LocationOption as LocationOptionType } from "./LocationIndicators";
import css from "./NoticesFilters.module.css";

export default function LocationOptionComponent(
  props: OptionProps<LocationOptionType, false>,
) {
  const inputValue = props.selectProps.inputValue ?? "";
  const label = props.label;

  const matchIndex = label.toLowerCase().indexOf(inputValue.toLowerCase());

  return (
    <components.Option {...props}>
      {matchIndex >= 0 && inputValue ? (
        <>
          <span>{label.slice(0, matchIndex + inputValue.length)}</span>
          <span className={css.locationOptionMuted}>
            {label.slice(matchIndex + inputValue.length)}
          </span>
        </>
      ) : (
        label
      )}
    </components.Option>
  );
}
