"use client";
import AddPet from "../AddPet/AddPet";
import PetsList from "../PetsList/PetsList";
import css from "./PetsBlock.module.css";
export default function PetsBlock() {
  return (
    <div className={css.petsBlock}>
      <div className={css.petsWrapper}>
        <p className={css.petsTitle}>My pets</p>
        <AddPet />
      </div>
      <PetsList />
    </div>
  );
}
