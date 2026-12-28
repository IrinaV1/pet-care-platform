"use client";
import { Notice } from "@/types/notices";
import NoticesItem from "../NoticesItem/NoticesItem";
import css from "./NoticesList.module.css";
type NoticesListProps = {
  notices: Notice[];
};

export default function NoticesList({ notices }: NoticesListProps) {
  console.log("notices:", notices);
  return (
    <section className={css.noticesListSection}>
      <div className={`${css.containerNoticesList} container`}>
        <ul className={css.noticesList}>
          {notices.map((notice) => (
            <li className={css.noticesItem} key={notice._id}>
              <NoticesItem notice={notice} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
