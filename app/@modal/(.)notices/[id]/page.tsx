"use client";
import Modal from "@/components/Modal/Modal";
import ModalNotice from "@/components/ModalNotice/ModalNotice";
import { useRouter } from "next/navigation";

export default function NoticeModalPage() {
  const router = useRouter();
  return (
    <Modal onClose={() => router.back()} size="notice">
      <ModalNotice />
    </Modal>
  );
}
