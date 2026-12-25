"use client";
import Image from "next/image";
import css from "./Hero.module.css";
import Logo from "../Logo/Logo";
import { useState } from "react";
import Loader from "../Loader/Loader";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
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
          onLoad={() => setIsLoaded(true)}
        />
      </picture>
      <div className={css.overlay} />
      {!isLoaded && <Loader variant="home" progress={85} />}
      {isLoaded && (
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
