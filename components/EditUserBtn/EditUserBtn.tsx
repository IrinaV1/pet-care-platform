"use client";
import { useState } from "react";
import css from "./EditUserBtn.module.css";
import Modal from "../Modal/Modal";
import ModalEditUser from "../ModalEditUser/ModalEditUser";

export default function EditUserBtn() {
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
        <Modal onClose={() => setIsModalOpen(false)}>
          <ModalEditUser />
        </Modal>
      )}
    </>
  );
}
