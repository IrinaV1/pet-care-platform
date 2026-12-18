import Button from "../Button/Button";
import css from "./Pagination.module.css";

// type PaginationProps = {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// };
export default function Pagination(
  {
    //   currentPage,
    //   totalPages,
    //   onPageChange,
  },
  // : PaginationProps,
) {
  return (
    <nav className={css.pagination} aria-label="Pagination">
      <div className={css.prevWrapperBtn}>
        <Button variant="round" type="button" className={css.arrowBtn}>
          <svg
            className={`${css.icon} ${css.left} ${css.leftIcon1}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
          <svg
            className={`${css.icon} ${css.left} ${css.leftIcon2}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
        </Button>
        <Button variant="round" type="button" className={css.arrowBtn}>
          <svg
            className={`${css.icon} ${css.left}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
        </Button>
      </div>
      <ul className={css.pagesList}>
        <li className={css.pagesItem}>
          {/* //                      className={`${css.pageBtn} ${
            //   currentPage === 1 ? css.active : ""
            // }`} */}
          <Button variant="round" type="button" className={css.pageBtn}>
            1
          </Button>
        </li>
        <li className={css.pagesItem}>
          <Button variant="round" type="button" className={css.pageBtn}>
            2
          </Button>
        </li>
        <li className={` ${css.pagesItem} ${css.desktopPage}`}>
          <Button variant="round" type="button" className={css.pageBtn}>
            3
          </Button>
        </li>
        <li className={css.pagesItem}>
          <Button variant="round" type="button" className={css.pageBtn}>
            <span className={css.dots}>...</span>
          </Button>
        </li>
      </ul>
      <div className={css.nextWrapperBtn}>
        <Button variant="round" type="button" className={css.arrowBtn}>
          <svg
            className={`${css.icon} ${css.right}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
        </Button>

        <Button variant="round" type="button" className={css.arrowBtn}>
          <svg
            className={`${css.icon} ${css.right} ${css.rightIcon1}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
          <svg
            className={`${css.icon} ${css.right} ${css.rightIcon2}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
        </Button>
      </div>
    </nav>
  );
}
