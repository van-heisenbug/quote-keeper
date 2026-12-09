import quoteLocalStorage from "../model/database/quote-local-storage.js";
import randomQuote from "../view/random-quote.js";
//
function RandomQuoteController() {
  const randomQuoteBtn = document.getElementById("random-quote__btn");

  const init = () => {
    // on load
    loadRandomQuote();

    randomQuoteBtn.addEventListener("click", () => {
      loadRandomQuote();
    });
  };

  // TODO will refactor to model or view
  function loadRandomQuote() {
    quoteLocalStorage.retrieve();

    const currentQuotesRecord = quoteLocalStorage.getCurrentQuoteRecord();

    if (currentQuotesRecord.length === 0) {
      randomQuote.displayNoQuoteAvailable();
      return;
    }

    const untrashedQuotes = currentQuotesRecord.filter(
      (quote) => quote.isTrashed === false,
    );

    if (untrashedQuotes.length === 0) {
      randomQuote.displayNoQuoteAvailable();
      return;
    }

    const randomPick = getRandomQuote(untrashedQuotes);

    randomQuote.displayRandomQuote(randomPick);
  }

  function getRandomQuote(quotes) {
    const shuffledQuotes = shuffle(quotes);

    return shuffledQuotes[0];
  }

  // Helper - Copied from Google :D
  function randomIndex(maxExclusive) {
    const buf = new Uint32Array(1);
    const limit = Math.floor(2 ** 32 / maxExclusive) * maxExclusive;
    let n;
    do {
      crypto.getRandomValues(buf);
      n = buf[0];
    } while (n >= limit);
    return n % maxExclusive;
  }

  // Standard non-mutating Fisher-Yates shuffle - from Google. Will learn later
  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = randomIndex(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  return {
    init,
  };
}

const randomQuoteController = RandomQuoteController();

export default randomQuoteController;
