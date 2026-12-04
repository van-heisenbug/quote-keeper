//
function ModalDom() {
  // Looks like it got fixed after changing just the html id to app-modal :D
  const modal = document.getElementById("app-modal");
  const modalContent = modal.querySelector(".modal__content");

  return {
    modal,
    modalContent,
  };
}

const modalDom = ModalDom();

export default modalDom;
