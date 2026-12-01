//
function Form() {
  const validateForm = () => {};

  const createForm = ({ quote, author, source } = {}, purpose) => {
    const fragment = document.createDocumentFragment();

    const formTitle = document.createElement("p");
    formTitle.classList.add("form__title");
    formTitle.textContent = purpose === "edit" ? "Edit Quote" : "Add New Quote";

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
    quoteInput.value = quote ? quote : "";

    quoteFormControl.append(quoteLabel, quoteInput);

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
    authorInput.value = author ? author : "";

    authorFormControl.append(authorLabel, authorInput);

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
    sourceInput.value = source ? source : "";

    sourceFormControl.append(sourceLabel, sourceInput);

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

    return fragment;
  };

  return {
    createForm,
  };
}

const form = Form();

export default form;
