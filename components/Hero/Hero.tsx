import Image from "next/image";
import css from "./Hero.module.css";
import Logo from "../Logo/Logo";

export default function Hero() {
  return (
    <section className={css.hero}>
      <Image
        alt="dog"
        src="/images/hero.jpg"
        fill
        priority
        className={css.image}
      />
      <div className={css.overlay} />
      <div className={css.content}>
        <div className="container">
          <div className={css.wrapperLogo}>
            <Logo variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
