import HomeHero from "@/components/HomeHero/HomeHero";
import css from "./page.module.css";
import HomeImage from "@/components/HomeImage/HomeImage";
export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.homeContent}>
        <HomeHero />
        <HomeImage />
      </div>
    </main>
  );
}
