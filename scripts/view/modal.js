import modalDom from "./modal-dom.js";

function Modal() {
  let _contentType = null;

  const open = ({ contentToRender, contentType } = {}) => {
    if (!contentToRender) {
      throw new Error("Please pass a contentToRender!");
    }

    if (!contentType) {
      throw new Error("Please pass the contentType to render!");
    }

    modalDom.modalContent.replaceChildren(contentToRender); // Removes previous content and append new contentToRender
    modalDom.modal.showModal();
    _contentType = contentType;
  };

  const close = () => {
    modalDom.modalContent.replaceChildren();
    _contentType = null;
    modalDom.modal.close();
  };

  const getContentType = () => _contentType;

  return {
    open,
    close,
    getContentType,
  };
}

const modal = Modal();

export default modal;
