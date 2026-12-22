import Link from "next/link";
import css from "./AddPet.module.css";

export default function AddPet() {
  return (
    <Link href="/add-pet" className={css.addPet}>
      Add pet
      <svg className={css.iconAddPet} width="18" height="18" aria-hidden="true">
        <use href="/icons.svg#icon-plus" />
      </svg>
    </Link>
  );
}
