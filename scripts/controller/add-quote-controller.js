import modal from "../view/modal.js";
import form from "../view/form.js";

function AddQuoteController() {
  const addQuoteBtn = document.getElementById("random-quote__add-btn");

  const init = () => {
    addQuoteBtn.addEventListener("click", (e) => {
      // Creates the empty form
      const addQuoteForm = form.createForm();
      // Opens the modal and inject the empty form
      modal.open(addQuoteForm, "form");
    });
  };

  return { init };
}

const addQuoteController = AddQuoteController();

export default addQuoteController;
