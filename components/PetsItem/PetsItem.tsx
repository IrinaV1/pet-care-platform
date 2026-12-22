import Image from "next/image";
import css from "./PetsItem.module.css";

export type Pet = {
  id: string;
  imgURL: string;
  name: string;
  birthday: string;
  sex: string;
  species: string;
  category: string;
};

type PetsItemProps = {
  pet: Pet;
  onDelete: (id: string) => void;
};

export default function PetsItem({ pet, onDelete }: PetsItemProps) {
  return (
    <li className={css.petItem}>
      <div className={css.imageWrapper}>
        <Image
          src={pet.imgURL}
          alt={pet.name}
          width={66}
          height={66}
          className={css.image}
        />
      </div>

      <div className={css.petInfo}>
        <h3 className={css.name}>{pet.name}</h3>
        <ul className={css.infoList}>
          <li className={css.infoItem}>
            <span className={css.infoLabel}>Name</span>
            <span className={css.infoValue}>{pet.name}</span>
          </li>

          <li className={css.infoItem}>
            <span className={css.infoLabel}>Birthday</span>
            <span className={css.infoValue}>{pet.birthday}</span>
          </li>

          <li className={css.infoItem}>
            <span className={css.infoLabel}>Sex</span>
            <span className={css.infoValue}>{pet.sex}</span>
          </li>

          <li className={css.infoItem}>
            <span className={css.infoLabel}>Species</span>
            <span className={css.infoValue}>{pet.species}</span>
          </li>

          {/* <li className={css.infoItem}>
            <span className={css.infoLabel}>Category</span>
            <span className={css.infoValue}>{pet.category}</span>
          </li> */}
        </ul>
      </div>

      <button
        type="button"
        className={css.deleteBtn}
        aria-label={`Delete ${pet.name}`}
        onClick={() => onDelete(pet.id)}
      >
        <svg className={css.iconDel} width="16" height="16" aria-hidden="true">
          <use href="/icons.svg#icon-trash" />
        </svg>
      </button>
    </li>
  );
}
