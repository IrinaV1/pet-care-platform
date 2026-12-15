import RegistrationForm from "@/components/RegistrationForm/RegistrationForm";
import css from "./page.module.css";
import PetBlock from "@/components/PetBlock/PetBlock";

export default function Register() {
  return (
    <main className={css.login}>
      <div className={`${css.frame} container`}>
        <section className={css.imagePanel} aria-label="PetLove pet preview">
          <PetBlock
            image="/images/login-cat-desktop.png"
            imageClassName={css.catImage}
            pet={{
              name: "Jack",
              birthday: "18.10.2021",
              emoji: "🐈",
              description:
                "Jack is a gray Persian cat with green eyes. He loves to be pampered and groomed, and enjoys playing with toys.",
            }}
          />
        </section>

        <section className={css.formPanel}>
          <RegistrationForm />
        </section>
      </div>
    </main>
  );
}
