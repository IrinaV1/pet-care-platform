import Link from "next/link";
import css from "./not-found.module.css";
import Image from "next/image";
import Header from "@/components/Header/Header";

export default function NotFound() {
  return (
    <>
      {/* <Header variant="default" /> */}
      <main className={`${css.wrapper} container`}>
        <div className={css.containerNotFound}>
          <div className={css.wrapperText}>
            <h1 className={css.title}>
              <span>4</span>
              <Image
                src="/images/notfound.png"
                alt="Not found"
                width={280}
                height={280}
                loading="eager"
                className={css.image}
              />
              <span>4</span>
            </h1>
            <p className={css.text}>Ooops! This page not found :(</p>
          </div>
          <Link href="/" className={css.btn}>
            To home page
          </Link>
        </div>
      </main>
    </>
  );
}
