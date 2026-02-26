export default function ConfirmationModal({openModal, type}) {
    return (
    <Modal open={openModal} type={type}>
      <p>Tu formulario se envió exitosamente</p>
      <p>Pronto nos pondremos en contacto contigo</p>
      <Button onClick={onConfirm}>Ir a inicio</Button>
    </Modal>
  );
}