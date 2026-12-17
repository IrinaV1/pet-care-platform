import Button from "../Button/Button";
import css from "./SearchField.module.css";

export default function SearchField() {
  return (
    <form className={css.form}>
      <input
        type="text"
        name="search"
        placeholder="Search"
        className={css.input}
      />

      <Button type="button" className={css.closeBtn}>
        <svg className={css.closeIcon} width={18} height={18}>
          <use href="/icons.svg#icon-cross-small" />
        </svg>
      </Button>

      <Button type="submit" className={css.searchBtn}>
        <svg className={css.searchIcon} width={18} height={18}>
          <use href="/icons.svg#icon-search" />
        </svg>
      </Button>
    </form>
  );
}
