"use client";

import { useState } from "react";
import css from "./LogOutBtn.module.css";
import Modal from "../Modal/Modal";
import ModalApproveAction from "../ModalApproveAction/ModalApproveAction";

type LogOutBtnProps = {
  variant?: "default" | "aside";
};
export default function LogOutBtn({ variant = "default" }: LogOutBtnProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${css.logOutBtn} ${css[variant]}`}
        onClick={() => setIsModalOpen(true)}
      >
        Log out
      </button>

      {isModalOpen && (
        <Modal size="approve" onClose={() => setIsModalOpen(false)}>
          <ModalApproveAction onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </>
  );
}
