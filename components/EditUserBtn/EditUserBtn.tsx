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
  variant?: "upload" | "edit";
};
export default function EditUserBtn({
  user,
  variant = "upload",
}: EditUserBtnProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`${css.editUserBtn} ${css[variant]}`}
        onClick={() => setIsModalOpen(true)}
      >
        {variant === "upload" ? (
          "Upload photo"
        ) : (
          <>
            <svg
              className={css.iconEdit}
              width="18"
              height="18"
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-edit-2" />
            </svg>
          </>
        )}
      </button>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)} size="edit">
          <ModalEditUser user={user} />
        </Modal>
      )}
    </>
  );
}
