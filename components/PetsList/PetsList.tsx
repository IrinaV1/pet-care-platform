"use client";

import PetsItem from "../PetsItem/PetsItem";
import css from "./PetsList.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import { removePet } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";

export default function PetsList() {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const pets = user?.pets ?? [];
  const handleDelete = async (id: string) => {
    try {
      await removePet(id);

      if (user) {
        setUser({
          ...user,
          pets: user.pets?.filter((pet) => pet._id !== id) ?? [],
        });
      }

      toast.success("Pet removed successfully");
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to remove pet");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  if (pets.length === 0) {
    return <p className={css.emptyMessage}>You don&#39;t have any pets yet.</p>;
  }
  return (
    <ul className={css.petsList}>
      {pets.map((pet) => (
        <PetsItem key={pet._id} pet={pet} onDelete={handleDelete} />
      ))}
    </ul>
  );
}
