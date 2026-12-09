import randomQuoteDom from "../view/random-quote-dom.js";

function RandomQuote() {
  const clearDisplay = () => {
    randomQuoteDom.quote.textContent = "";
    randomQuoteDom.author.textContent = "";
    randomQuoteDom.source.textContent = "";
    randomQuoteDom.dateAdded.textContent = "";
  };

  const displayRandomQuote = (randomPick) => {
    const span = document.createElement("span");
    span.classList.add("random-quote__word");
    span.style.setProperty("--i", 0);
    span.textContent = randomPick.quote;

    randomQuoteDom.quote.replaceChildren(span);
    randomQuoteDom.author.textContent = randomPick.author;
    randomQuoteDom.source.textContent = randomPick.source;
    randomQuoteDom.dateAdded.textContent = toAmericanDateFormat(
      randomPick.dateAdded,
    );
  };

  const displayNoQuoteAvailable = () => {
    const span = document.createElement("span");
    span.classList.add("random-quote__word");
    span.style.setProperty("--i", 0);
    span.textContent =
      "No Quote Available! Add more quotes to start picking one randomly!";

    randomQuoteDom.quote.replaceChildren(span);
  };

  // Helper
  function toAmericanDateFormat(dateInISOString) {
    return new Date(dateInISOString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  return {
    displayRandomQuote,
    clearDisplay,
    displayNoQuoteAvailable,
  };
}

const randomQuote = RandomQuote();

export default randomQuote;
