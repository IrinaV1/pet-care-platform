import css from "./ModalAttention.module.css";

import Link from "next/link";

export default function ModalAttention() {
  return (
    <div className={css.containerModal}>
      <div className={css.noticeContainer}>
        <p className={css.image}>🐶</p>
      </div>

      <h2 className={css.title}>Attention</h2>

      <p className={css.comment}>
        We would like to remind you that certain functionality is available only
        to authorized users.If you have an account, please log in with your
        credentials. If you do not already have an account, you must register to
        access these features.
      </p>

      <div className={css.actions}>
        <Link href="/login" className={css.loginLink}>
          Log in
        </Link>
        <Link href="/register" className={css.registerLink}>
          Registration
        </Link>
      </div>
    </div>
  );
}
