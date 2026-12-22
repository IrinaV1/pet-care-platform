type ModalApproveActionProps = {
  onClose: () => void;
};

export default function ModalApproveAction({
  onClose,
}: ModalApproveActionProps) {
  return (
    <>
      <div>ModalApproveAction</div>
      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </>
  );
}
