/* VIEW */
import tableDom from "../view/table-dom.js";

/* MODEL */
import quoteLocalStorage from "../model/database/quote-local-storage.js";
import table from "../view/table.js";
import modal from "../view/modal.js";

function TableController() {
  const init = () => {
    console.log(window.modal);
    console.log(modal === document.getElementById("modal")); // Will log true

    loadTableRows();

    tableDom.tableContainer.addEventListener("click", (e) => {
      const btnClicked = e.target.closest("button");

      if (!btnClicked) return; // So click event callback function do not fire if it's not a button

      const action = btnClicked.dataset.action;

      if (action === "edit-quote") {
        console.log(window.modal);
        console.log(modal === document.getElementById("modal")); // Will log true
      } else if (action === "trash-quote") {
        console.log("you are trashing");
      }
    });
  };

  const loadTableRows = () => {
    // This is when I have to talk to local storage
    quoteLocalStorage.retrieve();
    const currentQuoteData = quoteLocalStorage.getCurrentQuoteRecord();

    if (currentQuoteData.length === 0) {
      console.log("hehe");
      return;
    }

    currentQuoteData.forEach((quoteRecord) => {
      const quoteRow = table.createTableRow(quoteRecord);
      tableDom.tableBody.appendChild(quoteRow);
      console.log("A new row has been created");
    });

    console.log(table.getTotalRows());
  };

  return {
    init,
    loadTableRows,
  };
}

const tableController = TableController();

export default tableController;
