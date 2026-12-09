import quoteLocalStorage from "../model/database/quote-local-storage.js";
import randomQuote from "../view/random-quote.js";
import tableController from "./table-controller.js";

function DeleteAllQuotesController() {
  const deleteAllQuotesBtn = document.getElementById(
    "random-quote__delete-quotes-btn",
  );

  const init = () => {
    deleteAllQuotesBtn.addEventListener("click", (e) => {
      const btnClicked = e.target.closest("button");

      if (!btnClicked) return;

      const confirmDelete = confirm(
        "Deleting all quotes cannot be undone! Click OK to confirm!",
      );

      if (!confirmDelete) return;

      // TODO - scary, wipes out entire record
      quoteLocalStorage.removeAllQuotes();

      // Wipe out table rows
      tableController.deleteAllRows();

      // Removes random quote displayed
      randomQuote.clearDisplay();

      randomQuote.displayNoQuoteAvailable();
    });
  };

  return { init };
}

const deleteAllQuotesController = DeleteAllQuotesController();

export default deleteAllQuotesController;
