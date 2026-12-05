import modal from "../view/modal.js";
import modalDom from "../view/modal-dom.js";
import form from "../view/form.js";
import formController from "./form-controller.js";

function ModalController() {
  let currentContentType = null;

  const init = () => {
    modalDom.modal.addEventListener("click", (e) => {
      // Backdrop is clicked (outside modal body)
      if (e.target === modalDom.modal) {
        if (currentContentType === "form") {
          if (form.hasInputWithValue() && !confirmClose()) return;

          flushModalContents();
        }
      }

      // Modal's close button (X) is clicked
      if (e.target.closest("button") && e.target.closest(".modal__close-btn")) {
        if (currentContentType === "form") {
          if (form.hasInputWithValue() && !confirmClose()) return;

          flushModalContents();
        }
      }
    });

    // Keyboard (ESCP) is pressed
    modalDom.modal.addEventListener("cancel", (e) => {
      e.preventDefault();
      // TODO - Pressing ESCP more than once closes the modal - BUGGGGG
      if (currentContentType === "form") {
        // TODO - BUGGGGG -> Pressing escape twice and reopening modal afterwards identifies that the previous form was not purged
        if (form.hasInputWithValue() && !confirmClose()) return;

        flushModalContents();
      }
    });

    // Fires when a modal is open/active
    modalDom.modal.addEventListener("toggle", (e) => {
      if (e.newState !== "open") return;

      // If modal is open, assign its current content type to the controller's state
      currentContentType = modal.getContentType();
    });
  };

  function flushModalContents() {
    // Explicitly remove click listener from the form
    formController.removeFormListeners();

    // Erases the modal's content, including the form node and closes
    modal.close();

    // Update the form's created state to false
    form.purgeForm(); // TODO - Will review if this is useful
  }

  // Returns Boolean
  function confirmClose() {
    return confirm("You have unsaved entries. Are you sure you want to close?");
  }

  return {
    init,
    flushModalContents,
  };
}

const modalController = ModalController();

export default modalController;
