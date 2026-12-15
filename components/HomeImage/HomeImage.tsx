"use client";

import Image from "next/image";
import css from "./HomeImage.module.css";

export default function HomeImage() {
  return (
    <section className={css.hero}>
      <div className="container">
        <div className={css.containerHero}>
          <picture>
            <source
              media="(min-width: 1280px)"
              srcSet="/images/home-image.png"
            />
            <source
              media="(min-width: 768px)"
              srcSet="/images/home-image-tab.png"
            />
            <Image
              src="/images/home-image-mob.png"
              alt="pets"
              width={670}
              height={560}
              priority
              className={css.homeImg}
              sizes="(min-width: 1280px) 1216px, (min-width: 768px) 704px, 335px"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
