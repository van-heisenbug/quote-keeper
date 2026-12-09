function RandomQuoteDom() {
  const quote = document.getElementById("random-quote");
  const author = document.getElementById("random-quote__author");
  const source = document.getElementById("random-quote__source");
  const dateAdded = document.getElementById("random-quote__date-added");

  return {
    quote,
    author,
    source,
    dateAdded,
  };
}

const randomQuoteDom = RandomQuoteDom();

export default randomQuoteDom;
