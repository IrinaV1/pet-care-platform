import css from "./Loader.module.css";

type LoaderProps = {
  progress?: number;
  variant?: "home" | "default";
};
export default function Loader({
  progress = 85,
  variant = "default",
}: LoaderProps) {
  return (
    <div className={`${css.loader} ${css[variant]}`}>
      <div className={css.wrapper}>
        <svg className={css.circle} aria-hidden="true">
          <use
            href={
              variant === "home"
                ? "/icons.svg#icon-ellipse"
                : "/icons.svg#icon-ellipse-yellow"
            }
          />
        </svg>

        {progress !== undefined && (
          <span className={css.progress}>{progress}%</span>
        )}
      </div>
    </div>
  );
}
