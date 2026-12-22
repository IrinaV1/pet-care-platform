"use client";
import { useState } from "react";
import css from "./EditUserBtn.module.css";
import Modal from "../Modal/Modal";
import ModalEditUser from "../ModalEditUser/ModalEditUser";
type EditUserBtnProps = {
  user: {
    name: string;
    email: string;
    avatar: string | null;
    phone: string;
  };
};
export default function EditUserBtn({ user }: EditUserBtnProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={css.editUserBtn}
        onClick={() => setIsModalOpen(true)}
      >
        Upload photo
      </button>
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)} size="edit">
          <ModalEditUser user={user} />
        </Modal>
      )}
    </>
  );
}
