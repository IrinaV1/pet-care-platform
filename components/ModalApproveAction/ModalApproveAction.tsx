"use client";
import Button from "../Button/Button";
import css from "./ModalApproveAction.module.css";

type ModalApproveActionProps = {
  onClose: () => void;
};

export default function ModalApproveAction({
  onClose,
}: ModalApproveActionProps) {
  return (
    <div className={css.approveActionContainer}>
      <div className={css.approveContainer}>
        <p className={css.image}>🐈</p>
      </div>
      <h2 className={css.text}>Already leaving?</h2>
      <div className={css.wrapperBtn}>
        <Button type="button" className={css.yesBtn}>
          Yes
        </Button>
        <button className={css.cancelBtn} type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}
