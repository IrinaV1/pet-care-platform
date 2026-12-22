import UserBlock from "../UserBlock/UserBlock";
import css from "./UserCard.module.css";

const user = {
  name: "Ira",
  avatar: "",
  // https://ftp.goit.study/img/pets/5.webp
  email: "fxgfxcg",
  phone: "vchgc",
};

export default function UserCard() {
  return (
    <div className={css.userCard}>
      <UserBlock user={user} />
    </div>
  );
}
