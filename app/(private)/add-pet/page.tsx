import PetBlock from "@/components/PetBlock/PetBlock";
import css from "./page.module.css";
import AddPetForm from "@/components/AddPetForm/AddPetForm";

export default function AddPet() {
  return (
    <main className={css.addPet}>
      <div className={`${css.frame} container`}>
        <div className={css.imagePanel}>
          <PetBlock image="/images/add-pet.png" alt="Pet" variant="addPet" />
        </div>
        <AddPetForm />
      </div>
    </main>
  );
}
