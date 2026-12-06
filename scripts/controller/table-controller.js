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

    // Listen to the table body
    tableDom.tableBody.addEventListener("click", (e) => {
      const btnClicked = e.target.closest("button");

      if (!btnClicked) return;

      const action = btnClicked.dataset.action;
      const quoteId = btnClicked.closest(".quote-table__row").id;

      quoteLocalStorage.retrieve();

      // Just a clone - retrieved on click
      const currentQuoteRecord = quoteLocalStorage.getCurrentQuoteRecord();

      // Check if the clicked quote actually exists on DB
      const quoteFoundInRecord = currentQuoteRecord.find(
        (quoteRecord) => quoteRecord.id === quoteId,
      );
      // TODO - will refactor this since each click actually makes a fetch

      if (!quoteFoundInRecord) {
        throw new Error("The quote id does not exist");
      }

      // If the quote exists, check whether it's edit or trash action
      if (action === "edit-quote") {
        // Create the form that renders the quote details
        const editQuoteForm = form.createForm({
          valueToRender: quoteFoundInRecord,
          purpose: action,
        });

        // Open the modal with the form injected
        modal.open({
          contentToRender: editQuoteForm,
          contentType: "form",
        });

        // Initialize form listeners
        formController.attachFormListeners();
      } else if (action === "trash-quote") {
        const confirmTrash = confirm("Put this Quote to your Trash folder?");

        if (!confirmTrash) return;

        // TODOOOOO - Remind me to refactor this to ensure controller is not doing a lot of work
        // For now, this is what I want

        // Now I realized that this was actually something that would need refactoring

        // Because I am mutating a clone, that means I have to rehydrate, call the trash/untrash method,
        // find and replace, then resave to local storage

        // Rehydrate so I can use the methods
        const rebuiltQuote = Quote(quoteFoundInRecord);
        rebuiltQuote.trash(); // This is the point that humbled me. Looks like I was not doing real MVC pattern after all

        // This time, I do not have to call quoteLocalStorage.retrieve() again
        // Because current currentQuoteRecord still matches original
        const trashedQuote = rebuiltQuote.getState();

        quoteLocalStorage.update(trashedQuote);
        table.deleteTableRow(trashedQuote.id);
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
      // Only untrashed quote
      if (!quoteRecord.isTrashed) {
        const quoteRow = table.createTableRow(quoteRecord);
        tableDom.tableBody.appendChild(quoteRow);
      }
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
