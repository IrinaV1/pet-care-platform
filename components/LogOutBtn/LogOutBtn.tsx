"use client";

import { useState } from "react";
import css from "./LogOutBtn.module.css";
import Modal from "../Modal/Modal";
import ModalApproveAction from "../ModalApproveAction/ModalApproveAction";
import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/api/clientApi";
import toast from "react-hot-toast";

type LogOutBtnProps = {
  variant?: "default" | "aside" | "profile";
};
export default function LogOutBtn({ variant = "default" }: LogOutBtnProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const clearUser = useAuthStore((state) => state.clearUser);
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logoutUser();

      clearUser();
      setIsModalOpen(false);
      router.push("/");
    } catch {
      toast.error("Failed to log out. Please try again.");
    }
  };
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
          <ModalApproveAction
            onClose={() => setIsModalOpen(false)}
            onApprove={handleLogout}
          />
        </Modal>
      )}
    </>
  );
}
