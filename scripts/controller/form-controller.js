import formDom from "../view/form-dom.js";
import form from "../view/form.js";

function FormController() {
  // TODO - Will make passing of args to know what listener to add
  const attachFormListener = () => {
    if (form.getIsCreated) {
      // Attach the listener
      formDom.getFormContainer().addEventListener("submit", handleFormSubmit);
    }
  };

  // TODO - Will make passing of args to know what listener to remove
  const removeFormListener = () => {
    if (!form.getIsCreated) {
      throw new Error("Nothing to remove. No active form detected!");
    }

    // Remove listeners from the form
    formDom.getFormContainer().removeEventListener("submit", handleFormSubmit);
  };

  function handleFormSubmit(e) {
    e.preventDefault();
    // Check if empty
    if (form.hasInputWithValue()) {
      console.log("Yes");
    } else {
      console.log("No");
    }
  }

  return { attachFormListener, removeFormListener };
}

const formController = FormController();

export default formController;
