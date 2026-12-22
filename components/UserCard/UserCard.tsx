import EditUserBtn from "../EditUserBtn/EditUserBtn";
import LogOutBtn from "../LogOutBtn/LogOutBtn";
import PetsBlock from "../PetsBlock/PetsBlock";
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
      <div className={css.editWrapper}>
        <EditUserBtn user={user} variant="edit" />
      </div>
      <UserBlock user={user} />
      <PetsBlock />
      <LogOutBtn />
    </div>
  );
}
