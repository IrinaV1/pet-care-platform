import css from "./page.module.css";
import MainClient from "./MainClient";

export default function Main() {
  return (
    <main className={css.main}>
      <MainClient />
    </main>
  );
}
