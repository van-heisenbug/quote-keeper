/* MODEL */
import quoteLocalStorage from "../model/database/quote-local-storage.js";
import Quote from "../model/quote.js";

/* VIEW */
import formDom from "../view/form-dom.js";
import form from "../view/form.js";
import table from "../view/table.js";
import tableDom from "../view/table-dom.js";

function FormController() {
  // TODO - Will make passing of args to know what listener to add
  const attachFormListeners = () => {
    // TODO - Not sure if this is useful yet
    if (!form.getIsCreated) {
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
    if (!form.getIsCreated()) {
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

    const emptyInputs = form.hasEmptyInputs();

    if (emptyInputs.length > 0) {
      // Loop
      emptyInputs.forEach((input) => {
        // TODO - because I am relying on CSS to visually remove warnings,
        // I must create another listener (focusout) that bubbles to remove the class name

        input.value = input.value.trim(); // A bit useless because input focusout already trims the value
        input.parentElement.classList.add("form__required-warning");
      });

      // Stops the function execution and immediately return
      return;
    }

    // This here only executes if emptyInputs check above is falsy

    const [quote, author, source] = formDom.getFormInputFields();

    // Call Model to create Quote
    const quoteEntry = Quote({
      quote: quote.value.trim(),
      author: author.value.trim(),
      source: source.value.trim(),
    });

    const newQuoteEntry = quoteEntry.getState();

    quoteLocalStorage.save(newQuoteEntry); // I now learned how to actually read stack traces in dev tool because of this deliberate bug haahah

    const newTableRow = table.createTableRow(newQuoteEntry);
    // If I omit newQuoteEntry from the argument, it creates an entry of empty data causing a bug

    tableDom.tableBody.appendChild(newTableRow);

    // TODO - NOT YET DONE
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

  return { attachFormListeners, removeFormListeners };
}

const formController = FormController();

export default formController;
