"use client";
import { components, type IndicatorsContainerProps } from "react-select";
import css from "./NoticesFilters.module.css";

export type LocationOption = {
  value: string;
  label: string;
};
export default function LocationIndicators(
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
