import formDom from "./form-dom.js";

//
function Form() {
  const EDIT_QUOTE = "edit-quote";
  const ADD_NEW_QUOTE = "add-new-quote";

  let isCreated = false;
  let initialValueToRender = null;
  let createdTo = null;

  const getState = () => {
    return {
      isCreated,
      initialValueToRender,
      createdTo,
    };
  };

  // Can't find a better name
  const purgeForm = () => {
    isCreated = false;
    initialValueToRender = null;
    createdTo = null;
  };

  // Returns an array of empty input node references or an empty array
  const getEmptyInputs = () => {
    return formDom
      .getFormInputFields()
      .filter((input) => input.value.trim() === "");
  };

  const hasInputWithValue = () => {
    return formDom
      .getFormInputFields()
      .some((input) => input.value.trim() !== "");
  };

  // The object param with fallback allows me to call createForm with or without args passed
  const createForm = ({ valueToRender = {}, purpose } = {}) => {
    const fragment = document.createDocumentFragment();

    const formTitle = document.createElement("p");
    formTitle.classList.add("form__title");
    formTitle.textContent =
      purpose === EDIT_QUOTE ? "Edit Quote" : "Add New Quote";

    const formContainer = document.createElement("div");
    formContainer.classList.add("form-container");

    const form = document.createElement("form");
    form.classList.add("form");
    form.id = "form";

    const quoteFormControl = document.createElement("div");
    quoteFormControl.classList.add("form__control");
    const quoteLabel = document.createElement("label");
    quoteLabel.htmlFor = "quote";
    quoteLabel.textContent = "Quote";
    const quoteInput = document.createElement("input");
    quoteInput.type = "text";
    quoteInput.id = "quote";
    quoteInput.placeholder = " ";
    quoteInput.autocomplete = "off";
    quoteInput.maxLength = "150";
    quoteInput.value = valueToRender.quote ? valueToRender.quote : ""; // TODO might as well refactor this
    const quoteInputWarning = document.createElement("small");
    quoteInputWarning.textContent = "This field is required!";
    quoteInputWarning.classList.add("form__required-message");

    quoteFormControl.append(quoteLabel, quoteInput, quoteInputWarning);

    const authorFormControl = document.createElement("div");
    authorFormControl.classList.add("form__control");
    const authorLabel = document.createElement("label");
    authorLabel.htmlFor = "author";
    authorLabel.textContent = "Author";
    const authorInput = document.createElement("input");
    authorInput.type = "text";
    authorInput.id = "author";
    authorInput.placeholder = " ";
    authorInput.autocomplete = "off";
    authorInput.maxLength = "42";
    authorInput.value = valueToRender.author ? valueToRender.author : "";
    const authorInputWarning = document.createElement("small");
    authorInputWarning.textContent = "This field is required!";
    authorInputWarning.classList.add("form__required-message");

    authorFormControl.append(authorLabel, authorInput, authorInputWarning);

    const sourceFormControl = document.createElement("div");
    sourceFormControl.classList.add("form__control");
    const sourceLabel = document.createElement("label");
    sourceLabel.htmlFor = "source";
    sourceLabel.textContent = "Source";
    const sourceInput = document.createElement("input");
    sourceInput.type = "text";
    sourceInput.id = "source";
    sourceInput.placeholder = " ";
    sourceInput.autocomplete = "off";
    sourceInput.maxLength = "50";
    sourceInput.value = valueToRender.source ? valueToRender.source : "";
    const sourceInputWarning = document.createElement("small");
    sourceInputWarning.textContent = "This field is required!";
    sourceInputWarning.classList.add("form__required-message");

    sourceFormControl.append(sourceLabel, sourceInput, sourceInputWarning);

    const submitBtnFormControl = document.createElement("div");
    submitBtnFormControl.classList.add("form__control");
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit"; // Keeping type=submit so "Enter" fires the same click event
    submitBtn.classList.add("form__submit-btn");
    submitBtn.id = "form__submit-btn";
    submitBtn.textContent = "Submit";

    submitBtnFormControl.appendChild(submitBtn);
    form.append(
      quoteFormControl,
      authorFormControl,
      sourceFormControl,
      submitBtnFormControl,
    );
    formContainer.append(formTitle, form);
    fragment.appendChild(formContainer);

    // Set created state
    isCreated = true;
    initialValueToRender = valueToRender;
    createdTo = purpose === EDIT_QUOTE ? purpose : ADD_NEW_QUOTE;

    return fragment;
  };

  // Helper
  const clearFormFields = () => {
    if (isCreated) {
      formDom.getFormInputFields().forEach((input) => (input.value = ""));
    }
  };

  return {
    createForm,
    purgeForm,
    getState,
    getEmptyInputs,
    hasInputWithValue,
    clearFormFields,
  };
}

const form = Form();

export default form;
