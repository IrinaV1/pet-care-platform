import css from "./page.module.css";
import PetBlock from "@/components/PetBlock/PetBlock";
import LoginForm from "@/components/LoginForm/LoginForm";

export default function Login() {
  return (
    <main className={css.login}>
      <div className={`${css.frame} container`}>
        <section className={css.imagePanel} aria-label="PetLove pet preview">
          <PetBlock
            image="/images/login-dog.png"
            imageClassName={css.dogImage}
            pet={{
              name: "Rich",
              birthday: "21.09.2020",
              emoji: "🐶",
              description:
                "Rich would be the perfect addition to an active family that loves to play and go on walks. I bet he would love having a doggy playmate too!",
            }}
          />
        </section>

        <section className={css.formPanel}>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
