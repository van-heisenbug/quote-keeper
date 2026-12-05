import modal from "../view/modal.js";
import form from "../view/form.js";
import formController from "./form-controller.js";

function AddQuoteController() {
  const addQuoteBtn = document.getElementById("random-quote__add-btn");

  const init = () => {
    addQuoteBtn.addEventListener("click", (e) => {
      // Check if there's an existing form
      // Looks like this is not useless. It detected the bug when pressing escape twice while modal is open
      if (form.getState().isCreated) {
        throw new Error(
          "An existing call of createForm() was made somewhere but was not purged!",
        );
      }

      // Creates the empty form
      // Added explicit valueToRender as {} even if I already have a fallback set on createForm
      const addQuoteForm = form.createForm({
        valueToRender: {},
        purpose: "add-new-quote",
      });
      // Opens the modal and inject the empty form
      modal.open({
        contentToRender: addQuoteForm,
        contentType: "form",
      });

      // Once form is injected and rendered, start its listeners
      formController.attachFormListeners();
    });
  };

  return { init };
}

const addQuoteController = AddQuoteController();

export default addQuoteController;
