import UserCard from "@/components/UserCard/UserCard";
import css from "./page.module.css";

export default function Profile() {
  return (
    <main>
      <section className={css.userCardSection}>
        <div className={`${css.userCardContainer} container`}>
          <UserCard />
        </div>
      </section>
    </main>
  );
}
