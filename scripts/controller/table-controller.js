/* VIEW */
import tableDom from "../view/table-dom.js";
import table from "../view/table.js";
import modal from "../view/modal.js";
import modalDom from "../view/modal-dom.js";

/* MODEL */
import quoteLocalStorage from "../model/database/quote-local-storage.js";
import Quote from "../model/quote.js";
import form from "../view/form.js";
import formController from "./form-controller.js";

function TableController() {
  const init = () => {
    // On Load
    loadTableRows();

    // Add the listener
    tableDom.tableContainer.addEventListener("click", (e) => {
      const btnClicked = e.target.closest("button");

      if (!btnClicked) return; // So click event callback function do not fire if it's not a button

      const action = btnClicked.dataset.action;
      // TODO - Will check if I can refactor this
      // I don't like the data-label id thing
      const quoteId = btnClicked
        .closest(".quote-table__row")
        .querySelector('[data-label="ID"]').textContent; // This part here is buggy when I add a new button inside table container

      // Need to fetch fresh record
      quoteLocalStorage.retrieve();
      const currentQuoteRecord = quoteLocalStorage.getCurrentQuoteRecord();

      // TODO - Will make a separate constant for all constant resuable variabls like EDIT_QUOTE
      if (action === "edit-quote") {
        // Check if the quoteID from the DOM actually exists internally
        // Because DOM can be mutated in dev tools ahaha but I know this is not necessary in this project anyway
        const quoteFoundInRecord = currentQuoteRecord.find(
          (quoteRecord) => quoteRecord.id === quoteId,
        );

        if (!quoteFoundInRecord) {
          throw new Error("The quote id does not exist");
        }

        // If the id matches the actual record, rehydrate as Quote object
        // Or maybe I should care about injecting it to the modal first
        const editQuoteForm = form.createForm({
          valueToRender: quoteFoundInRecord,
          purpose: action,
        });

        modal.open({
          contentToRender: editQuoteForm,
          contentType: "form",
        });

        formController.attachFormListeners();

        // TODO - I now need to go back to my form controller to know
        // whether form is add/edit and whether I update table row and record
        // IMPORTANTTTTTTTTTT
      } else if (action === "trash-quote") {
        console.log("you are trashing");
        // TODO
      }
    });
  };

  const loadTableRows = () => {
    // Retrieve first
    quoteLocalStorage.retrieve();

    const currentQuoteRecord = quoteLocalStorage.getCurrentQuoteRecord();

    if (currentQuoteRecord.length === 0) {
      console.log("hehe"); // TODOOOOO
      return;
    }

    currentQuoteRecord.forEach((quoteRecord) => {
      const quoteRow = table.createTableRow(quoteRecord);
      tableDom.tableBody.appendChild(quoteRow);
    });
  };

  const deleteAllRows = () => {
    tableDom.tableBody.replaceChildren();
  };

  return {
    init,
    loadTableRows,
    deleteAllRows,
  };
}

const tableController = TableController();

export default tableController;
