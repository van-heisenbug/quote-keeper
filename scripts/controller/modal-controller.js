import modal from "../view/modal.js";
import modalDom from "../view/modal-dom.js";
import form from "../view/form.js";

function ModalController() {
  let currentContentType = null;

  const init = () => {
    modalDom.modal.addEventListener("click", (e) => {
      // Backdrop is clicked (outside modal body)
      if (e.target === modalDom.modal) {
        if (currentContentType === "form") {
          checkFormBeforeClosing();
          // Destroy form listeners TODO
        }
      }

      // Modal's close button (X) is clicked
      if (e.target.closest("button") && e.target.closest(".modal__close-btn")) {
        if (currentContentType === "form") {
          checkFormBeforeClosing();
          // Destroy form listeners TODO
        }
      }
    });

    // Keyboard (ESCP) is pressed
    modalDom.modal.addEventListener("cancel", (e) => {
      e.preventDefault();
      // TODO - Pressing ESCP more than once closes the modal - BUGGGGG
      if (currentContentType === "form") {
        checkFormBeforeClosing();
        // Destroy form listeners TODO
      }
    });

    // Fires when a modal is open/active
    modalDom.modal.addEventListener("toggle", (e) => {
      if (e.newState !== "open") return;

      // If modal is open, assign its current content type to the controller's state
      currentContentType = modal.getContentType();
    });
  };

  // TODO - I think this goes to either the form component or to modal component
  function checkFormBeforeClosing() {
    // Shallow copying nodelist to an array
    const inputFields = [...modalDom.modal.querySelectorAll("input")];

    // TODO - Will probably improve to not just check if empty
    const inputsAreEmpty = inputFields.every((input) => input.value === "");

    // If user typed something
    if (!inputsAreEmpty) {
      // Ask if they really want to close
      const confirmedClose = confirm(
        "You have unsaved entries. Are you sure you want to close?",
      );

      // If they do not want to close stop current function exec and return
      if (!confirmedClose) return;
    }

    // Only close if inputs are all empty or user confirmed to close
    modal.close();
    form.purge(); // TODO - Will review if this is useful
  }

  return {
    init,
  };
}

const modalController = ModalController();

export default modalController;
