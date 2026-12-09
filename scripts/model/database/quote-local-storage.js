/**
 * Factory Function
 * Singleton
 * Manages Local Storage
 */

function QuoteLocalStorage() {
  const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

  // TODO - I am intentionally doing this so I will remember to always async await fresh data first
  let currentQuoteRecord = [];

  const getCurrentQuoteRecord = () => structuredClone(currentQuoteRecord);

  const retrieve = () => {
    try {
      // Fetch
      const parsedQuotes =
        JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];

      if (parsedQuotes.length === 0) {
        currentQuoteRecord = [];
      }

      currentQuoteRecord = parsedQuotes;
    } catch (error) {
      throw new Error("Unable to retrieve from Local Storage.", {
        cause: error, // To preserve the original error object when propagated
      });
    }
  };

  const update = (targetQuote) => {
    // TODO - check if real object

    const index = currentQuoteRecord.findIndex(
      (quoteRecord) => quoteRecord.id === targetQuote.id,
    );

    currentQuoteRecord.splice(index, 1, targetQuote);

    const serializedQuoteRecord = JSON.stringify(currentQuoteRecord);

    localStorage.setItem(LOCAL_STORAGE_KEY, serializedQuoteRecord);
  };

  // Use only for one quote saving
  const save = (quoteEntry) => {
    if (!isValidObject(quoteEntry)) {
      throw new TypeError("quoteEntry must be a valid Object!");
    }

    if (Object.keys(quoteEntry).length === 0) {
      throw new Error(
        "Looks like you called save() either passing an empty quote object or did not pass at all!",
      );
    }

    // I am intentionally doing this so I will remember to always async await fresh data first
    // Right now, I am putting [] as fallback for my declaration above of currentQuoteRecord
    //  while I am building the edit and trash feature
    if (!currentQuoteRecord) {
      throw new Error(
        "You are trying to add new quote entry. However, you haven't fetched fresh data from database yet!",
      );
    }

    currentQuoteRecord.push(quoteEntry);

    const serializedQuoteRecord = JSON.stringify(currentQuoteRecord);

    localStorage.setItem(LOCAL_STORAGE_KEY, serializedQuoteRecord);
  };

  const removeAllQuotes = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    currentQuoteRecord = [];
  };

  /* HELPER */
  function isValidObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  return {
    retrieve,
    save,
    update,
    removeAllQuotes,
    getCurrentQuoteRecord,
  };
}

// The Singleton
const quoteLocalStorage = QuoteLocalStorage();

export default quoteLocalStorage;
