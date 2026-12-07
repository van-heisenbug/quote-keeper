import quoteLocalStorage from "../model/database/quote-local-storage.js";

//
function RandomQuoteController() {
  const randomQuoteBtn = document.getElementById("random-quote__btn");

  const init = () => {
    randomQuoteBtn.addEventListener("click", (e) => {
      const currentQuotesRecord = quoteLocalStorage.getCurrentQuoteRecord();

      if (currentQuotesRecord.length === 0) return; // TODO - this is not good for now

      const untrashedQuotes = currentQuotesRecord.filter(
        (quote) => quote.isTrashed === false,
      );

      console.log(untrashedQuotes);
    });
  };

  // Helper
  function randomizer() {}

  return {
    init,
  };
}

const randomQuoteController = RandomQuoteController();

export default randomQuoteController;
