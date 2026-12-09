/* MODEL */
import quoteLocalStorage from "../model/database/quote-local-storage.js";
import Quote from "../model/quote.js";

/* CONTROLLER */
import modalController from "./modal-controller.js";

/* VIEW */
import formDom from "../view/form-dom.js";
import form from "../view/form.js";
import table from "../view/table.js";
import tableDom from "../view/table-dom.js";

function FormController() {
  // TODO - Will make passing of args to know what listener to add
  const attachFormListeners = () => {
    // TODO - Not sure if this is useful yet
    if (!form.getState().isCreated) {
      throw new Error(
        "Trying to add a listener but there is no form created yet!",
      );
    }

    // If the if check above is falsy, then the codes below should execute
    // as if the form has been created

    // Event for submission
    formDom.getFormContainer().addEventListener("submit", handleFormSubmit);

    // Event for input focusout
    formDom.getFormContainer().addEventListener("focusout", handleInputCheck);
  };

  // TODO - Will make passing of args to know what listener to remove
  const removeFormListeners = () => {
    if (!form.getState().isCreated) {
      throw new Error("Nothing to remove. No active form detected!");
    }

    // Remove listeners from the form
    formDom.getFormContainer().removeEventListener("submit", handleFormSubmit);

    // Removes the input focusout
    formDom
      .getFormContainer()
      .removeEventListener("focusout", handleInputCheck);
  };

  function handleFormSubmit(e) {
    e.preventDefault();

    const emptyInputs = form.getEmptyInputs();

    if (emptyInputs.length > 0) {
      flagEmptyInputs(emptyInputs);
      return; // early exit
    }

    const currentFormState = form.getState();

    if (currentFormState.createdTo === "add-new-quote") {
      addNewQuote();
    }

    if (currentFormState.createdTo === "edit-quote") {
      editExistingQuote(currentFormState.initialValueToRender);
    }
  }

  function handleInputCheck(e) {
    const inputField = e.target.closest("input");

    if (!inputField) return;

    inputField.value = inputField.value.trim();

    const formControl = e.target.closest(".form__control");

    if (inputField.value !== "") {
      formControl.classList.remove("form__required-warning");
    }
  }

  // HELPER
  function flagEmptyInputs(emptyInputs) {
    if (!Array.isArray(emptyInputs)) {
      throw new Error("This function expects an array argument!");
    }

    emptyInputs.forEach((input) => {
      input.value = input.value.trim();
      input.parentElement.classList.add("form__required-warning");
    });
  }

  // TODO - will make this function to return successful adding or not
  function addNewQuote() {
    const [quote, author, source] = formDom.getFormInputFields(); // TODO - Redundant, will refactor later

    // Call Model to create Quote
    const quoteEntry = Quote({
      quote: quote.value.trim(),
      author: author.value.trim(),
      source: source.value.trim(),
    });

    // Grab the state ready for serialization
    const newQuoteEntry = quoteEntry.getState();

    // Serialize and save to local storage
    quoteLocalStorage.save(newQuoteEntry);

    const newTableRow = table.createTableRow(newQuoteEntry);

    tableDom.tableBody.appendChild(newTableRow);

    form.clearFormFields();
  }

  function editExistingQuote(originalQuote) {
    const [quoteInput, authorInput, sourceInput] = formDom.getFormInputFields(); // TODO - Redundant, will refactor later
    const newInputValues = {
      quote: quoteInput.value.trim(),
      author: authorInput.value.trim(),
      source: sourceInput.value.trim(),
    };

    const quoteKeys = Object.keys(newInputValues);

    // If at least one input value was changed
    // Can't find a better variable name for now
    const isUpdated = quoteKeys.some((key) => {
      return newInputValues[key] !== originalQuote[key];
    });

    if (!isUpdated) {
      const confirmNoChange = confirm(
        "No changes detected! Click OK to continue editing or Cancel to abort.",
      );

      if (confirmNoChange) return;

      // Close the modal
      // This handles clearing modal contents, including the form
      modalController.flushModalContents();
      return; // early exit so code below won't execute
    }

    // If a change was actually made

    const confirmChange = confirm("Are you sure you want to save changes?");

    if (!confirmChange) return;

    // This is the actual fix to the bug here!!!
    const quoteClone = structuredClone(originalQuote);
    quoteClone.quote = newInputValues.quote;
    quoteClone.author = newInputValues.author;
    quoteClone.source = newInputValues.source;

    quoteLocalStorage.retrieve(); // to reflect the current state / fresh data
    quoteLocalStorage.update(quoteClone); // update local storage

    // clear and close modal
    modalController.flushModalContents();

    // update table dom
    // Right now, I am only using the clone details rather than the actual internally saved quote
    // quoteClone matches the record anyways
    table.updateRowData(quoteClone);

    form.clearFormFields();
  }

  return { attachFormListeners, removeFormListeners };
}

const formController = FormController();

export default formController;
