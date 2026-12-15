import css from "./HomeHero.module.css";

export default function HomeHero() {
  return (
    <section className={css.hero}>
      <div className="container">
        <div className={css.containerHero}>
          <h1 className={css.title}>
            Take good <span className={css.accent}>care</span> of your small
            pets
          </h1>
          <div className={css.containerDescription}>
            <p className={css.description}>
              Choosing a pet for your home is a choice that is meant to enrich
              your life with immeasurable joy and tenderness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
