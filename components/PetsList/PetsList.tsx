"use client";
import PetsItem, { type Pet } from "../PetsItem/PetsItem";
import css from "./PetsList.module.css";
const pets: Pet[] = [
  {
    id: "1",
    imgURL: "https://ftp.goit.study/img/pets/5.webp",
    name: "Fluffy",
    birthday: "12.05.2022",
    sex: "Female",
    species: "Dog",
  },
  {
    id: "2",
    imgURL: "https://ftp.goit.study/img/pets/6.webp",
    name: "Barsik",
    birthday: "10.03.2021",
    sex: "Male",
    species: "Cat",
  },
];

export default function PetsList() {
  const handleDelete = (id: string) => {
    console.log("Delete pet:", id);
  };
  return (
    <ul className={css.petsList}>
      {pets.map((pet) => (
        <PetsItem key={pet.id} pet={pet} onDelete={handleDelete} />
      ))}
    </ul>
  );
}
