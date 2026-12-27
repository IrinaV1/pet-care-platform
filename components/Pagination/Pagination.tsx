"use client";
import { useEffect, useState } from "react";
import Button from "../Button/Button";
import css from "./Pagination.module.css";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

type PageItem = number | "dots";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);

    return () => {
      mediaQuery.removeEventListener("change", updateIsMobile);
    };
  }, []);
  if (totalPages <= 1) return null;
  const visiblePages = isMobile ? 2 : 3;

  const pages: PageItem[] = [];

  if (totalPages <= visiblePages) {
    pages.push(...Array.from({ length: totalPages }, (_, index) => index + 1));
  } else {
    const startPage = Math.min(
      Math.max(1, currentPage - visiblePages + 1),
      totalPages - visiblePages + 1,
    );

    pages.push(
      ...Array.from({ length: visiblePages }, (_, index) => startPage + index),
    );

    if (startPage + visiblePages - 1 < totalPages) {
      pages.push("dots");
    }
  }
  const handleFirst = () => onPageChange(1);
  const handlePrevious = () => onPageChange(currentPage - 1);
  const handleNext = () => onPageChange(currentPage + 1);
  const handleLast = () => onPageChange(totalPages);
  return (
    <nav className={css.pagination} aria-label="Pagination">
      <div className={css.prevWrapperBtn}>
        <Button
          variant="round"
          type="button"
          className={css.arrowBtn}
          onClick={handleFirst}
          disabled={currentPage === 1}
          aria-label="First page"
        >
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
        <Button
          variant="round"
          type="button"
          className={css.arrowBtn}
          onClick={handlePrevious}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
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

      {/* <ReactPaginate
        pageCount={totalPages}
        pageRangeDisplayed={isMobile ? 2 : 3}
        marginPagesDisplayed={0}
        breakLabel="..."
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        forcePage={currentPage - 1}
        containerClassName={css.pagesList}
        pageClassName={css.pagesItem}
        pageLinkClassName={css.pageBtn}
        activeClassName={css.active}
        breakClassName={css.pagesItem}
        breakLinkClassName={`${css.pageBtn} ${css.dots}`}
        previousLabel={null}
        nextLabel={null}
      /> */}
      <ul className={css.pagesList}>
        {pages.map((page, index) => (
          <li className={css.pagesItem} key={`${page}-${index}`}>
            {page === "dots" ? (
              <span className={css.dots}>...</span>
            ) : (
              <Button
                variant="round"
                type="button"
                className={`${css.pageBtn} ${
                  currentPage === page ? css.active : ""
                }`}
                onClick={() => onPageChange(page)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </Button>
            )}
          </li>
        ))}
      </ul>
      <div className={css.nextWrapperBtn}>
        <Button
          variant="round"
          type="button"
          className={css.arrowBtn}
          onClick={handleNext}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <svg
            className={`${css.icon} ${css.right}`}
            aria-hidden="true"
            width={20}
            height={20}
          >
            <use href="/icons.svg#icon-small-left" />
          </svg>
        </Button>

        <Button
          variant="round"
          type="button"
          className={css.arrowBtn}
          onClick={handleLast}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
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
