import Image from "next/image";
import css from "./FriendsItem.module.css";

export default function FriendsItem() {
  return (
    <article className={css.card}>
      <div className={css.logoWrapper}>
        <Image
          src="/images/friends.jpg"
          alt="Company logo"
          width={80}
          height={80}
          className={css.companyLogo}
        />
      </div>
      <div className={css.wrapperContacts}>
        <h2 className={css.title}>LKP “Lion”</h2>

        <address className={css.contacts}>
          <a href="mailto:company@email.com" className={css.link}>
            <span className={css.accent}>Email:</span>Ikplev@gmail.com
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kyiv"
            target="_blank"
            rel="noopener noreferrer"
            className={css.link}
          >
            <span className={css.accent}>Address:</span>
            Promuslova Street,56
          </a>

          <a href="tel:+380000000000" className={css.link}>
            <span className={css.accent}>Phone:</span>(032) 293-30-41
          </a>
        </address>
      </div>

      <div className={css.workHours}>
        <p className={css.timeWork}> 08:00 - 19:00</p>
      </div>
    </article>
  );
}
