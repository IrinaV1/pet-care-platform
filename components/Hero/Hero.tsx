import Image from "next/image";
import css from "./Hero.module.css";
import Logo from "../Logo/Logo";

type HeroProps = {
  isLoading: boolean;
  onLoaded: () => void;
};

export default function Hero({ isLoading, onLoaded }: HeroProps) {
  return (
    <section className={css.hero}>
      <picture className={css.picture}>
        <source media="(max-width: 767px)" srcSet="/images/hero-mob.jpg" />
        <source media="(max-width: 1279px)" srcSet="/images/hero-tab.jpg" />
        <Image
          alt="Dog"
          src="/images/hero.jpg"
          sizes="(max-width: 768px) 100vw, 1440px"
          fill
          preload
          className={css.image}
          onLoad={onLoaded}
        />
      </picture>
      <div className={css.overlay} />
      {!isLoading && (
        <div className={css.content}>
          <div className="container">
            <div className={css.wrapperLogo}>
              <Logo variant="hero" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
