import Image from "next/image";
import css from "./FriendsItem.module.css";
import { Friend } from "@/types/friend";

type FriendsItemProps = {
  friend: Friend;
};
const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export default function FriendsItem({ friend }: FriendsItemProps) {
  const workingDay = friend.workDays?.find((day) => day.isOpen);
  return (
    <article className={css.card}>
      <div className={css.logoWrapper}>
        <Image
          src={friend.imageUrl}
          alt={friend.title}
          width={80}
          height={80}
          className={css.companyLogo}
        />
      </div>
      <div className={css.wrapperContacts}>
        <h2 className={css.title}>{friend.title}</h2>

        <address className={css.contacts}>
          <a href={`mailto:${friend.email}`} className={css.link}>
            <span className={css.accent}>Email:</span>
            <span className={css.linkText}>{friend.email}</span>
          </a>
          <a
            href={friend.addressUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={css.link}
          >
            <span className={css.accent}>Address:</span>
            <span className={css.linkText}> {friend.address}</span>
          </a>

          <a href={`tel:${friend.phone}`} className={css.link}>
            <span className={css.accent}>Phone:</span>
            <span className={css.linkText}> {friend.phone}</span>
          </a>
        </address>
      </div>

      <div className={css.workHours}>
        <p className={css.timeWork}>
          {!workingDay
            ? "Closed"
            : workingDay.from === "00:00" && workingDay.to === "23:59"
              ? "Day and night"
              : `${workingDay.from} - ${workingDay.to}`}
        </p>
      </div>
    </article>
  );
}
