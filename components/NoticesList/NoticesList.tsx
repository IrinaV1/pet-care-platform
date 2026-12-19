"use client";
import NoticesItem from "../NoticesItem/NoticesItem";
import css from "./NoticesList.module.css";

export default function NoticesList() {
  return (
    <section className={css.noticesListSection}>
      <div className={`${css.containerNoticesList} container`}>
        <ul className={css.noticesList}>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
          <li className={css.noticesItem}>
            <NoticesItem />
          </li>
        </ul>
      </div>
    </section>
  );
}
