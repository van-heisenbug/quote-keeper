import modal from "../view/modal.js";
import form from "../view/form.js";
import formController from "./form-controller.js";

function AddQuoteController() {
  const addQuoteBtn = document.getElementById("random-quote__add-btn");

  const init = () => {
    addQuoteBtn.addEventListener("click", (e) => {
      // Check if there's an existing form
      // TODO - Kinda useless and unsafe
      if (form.getIsCreated()) {
        throw new Error(
          "An existing call of createForm() was made somewhere but was not purged!",
        );
      }

      // Creates the empty form
      const addQuoteForm = form.createForm();
      // Opens the modal and inject the empty form
      modal.open({
        contentToRender: addQuoteForm,
        contentType: "form",
      });

      // Once form is injected and rendered, start its listeners
      formController.attachFormListener();
    });
  };

  return { init };
}

const addQuoteController = AddQuoteController();

export default addQuoteController;
