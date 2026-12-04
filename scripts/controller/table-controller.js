/* VIEW */
import tableDom from "../view/table-dom.js";

/* MODEL */
import quoteLocalStorage from "../model/database/quote-local-storage.js";
import table from "../view/table.js";

function TableController() {
  const init = () => {
    loadTableRows();

    tableDom.tableContainer.addEventListener("click", (e) => {
      console.log(e.target);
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
