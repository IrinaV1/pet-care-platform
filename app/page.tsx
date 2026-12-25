import css from "./page.module.css";
// import MainClient from "./MainClient";
import Hero from "@/components/Hero/Hero";

export default function Main() {
  return (
    <main className={css.main}>
      {/* <MainClient /> */}
      <Hero />
    </main>
  );
}
