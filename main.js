import quoteForm from "./scripts/view/form.js";

//
const randomQuoteAction = document.querySelector(".random-quote__actions");
const modal = document.getElementById("modal");

randomQuoteAction.addEventListener("click", (e) => {
  if (!e.target.closest("button")) return;

  if (e.target.closest("#random-quote__add-btn")) {
    // Open Modal
    const form = quoteForm.createForm();
    const content = modal.querySelector(".modal__content");
    content.append(form);
    modal.showModal();
  } else if (e.target.closest("#random-quote__btn")) {
    // Display Random Quote
  }
});
