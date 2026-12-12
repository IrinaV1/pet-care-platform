"use client";

import css from "./Loader.module.css";

type LoaderProps = {
  progress?: number;
};
export default function Loader({ progress = 85 }: LoaderProps) {
  return (
    <div className={css.loader}>
      <div className={css.wrapper}>
        <svg className={css.circle} aria-hidden="true">
          <use href="/icons.svg#icon-ellipse" />
        </svg>

        {progress !== undefined && (
          <span className={css.progress}>{progress}%</span>
        )}
      </div>
    </div>
  );
}
