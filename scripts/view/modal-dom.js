//
function ModalDom() {
  const modal = document.getElementById("modal");
  const modalContent = modal.querySelector(".modal__content");

  return {
    modal,
    modalContent,
  };
}

const modalDom = ModalDom();

export default modalDom;
