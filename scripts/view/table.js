function Table() {
  // Mutated when a row is created or deleted
  let totalRows = 0; // TODO I probably wouldn't need this

  const tableHeaderMap = {
    id: "ID",
    quote: "Quote",
    author: "Author",
    source: "Source",
    dateAdded: "Date Added",
    actions: "Actions",
  };

  // For SVG creation
  const editSvgPathData =
    "M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z";
  const trashSvgPathData =
    "M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z";

  const getTotalRows = () => totalRows;

  // Expects an object
  const createTableRow = (rawQuote) => {
    const quote = isPlainObject(rawQuote) ? rawQuote : {};

    if (Object.keys(quote).length === 0) {
      throw new Error(
        "Looks like you called createTableRow either passing an empty quote object or did not pass at all!",
      );
    }

    // Create an array for looping
    const columnKeys = Object.keys(tableHeaderMap);

    const fragment = document.createDocumentFragment();

    const tr = document.createElement("tr");
    tr.classList.add("quote-table__row");
    tr.id = quote.id;

    // For each column key - currently (6) including "Actions" column
    columnKeys.forEach((key) => {
      // Build the DOM nodes
      const td = document.createElement("td");

      // Checks the exception first and exist early because Claude gave me a CSS that I have to adapt to
      if (key === "actions") {
        td.classList.add("quote-table__action");

        const actionBtns = createActionButtons();

        td.append(actionBtns);
        tr.appendChild(td);

        return; // Stop the current callback function in the loop so action td never gets data-label
      }

      if (key === "dateAdded") {
        const dateToDisplay = isLessThanAMinute(quote[key])
          ? "Just now"
          : toAmericanDateFormat(quote[key]);

        td.dataset.label = tableHeaderMap[key];
        td.textContent = dateToDisplay;
        tr.appendChild(td);
        return;
      }

      // Everything else reaches this line and gets a data-label
      td.dataset.label = tableHeaderMap[key];
      td.textContent = quote[key];

      tr.appendChild(td);
    });

    fragment.appendChild(tr);
    totalRows++; // My current state that flags the number of table rows ahaha

    return fragment;
  };

  const isLessThanAMinute = (dateInISOString) => {
    const rehydratedSavedDate = new Date(dateInISOString);
    const userTimeNow = new Date();

    // 1 second is 1000 milliseconds
    const differenceInSeconds = Math.floor(
      (userTimeNow - rehydratedSavedDate) / 1000,
    );

    return differenceInSeconds < 60;
  };

  const toAmericanDateFormat = (dateInISOString) => {
    return new Date(dateInISOString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const createSvg = (pathData) => {
    // create a namespace
    const nameSpace = "http://www.w3.org/2000/svg";

    const fragment = document.createDocumentFragment();

    // create an svg namespace
    const svg = document.createElementNS(nameSpace, "svg");

    // set the svg attribute - will refactor this if needed - TODO?
    svg.ariaHidden = true;
    svg.setAttribute("viewbox", "0 0 24 24");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("height", "24");
    svg.setAttribute("width", "24");
    svg.setAttribute("fill", "currentColor");

    // create a path namespace
    const path = document.createElementNS(nameSpace, "path");

    // give the path an attribute "d" for the drawing (icon)
    path.setAttribute("d", pathData);

    // append the path to the svg
    svg.appendChild(path);

    // now you have an svg icon
    fragment.appendChild(svg);

    return fragment;
  };

  const createActionButtons = () => {
    const fragment = document.createDocumentFragment();

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.classList.add("quote-table__edit-btn");
    editBtn.dataset.action = "edit-quote";
    editBtn.ariaLabel = "Edit quote";

    const editSvg = createSvg(editSvgPathData);

    editBtn.appendChild(editSvg);

    const trashBtn = document.createElement("button");
    trashBtn.type = "button";
    trashBtn.classList.add("quote-table__trash-btn");
    trashBtn.dataset.action = "trash-quote";
    trashBtn.ariaLabel = "Trash quote";

    const trashSvg = createSvg(trashSvgPathData);

    trashBtn.appendChild(trashSvg);

    fragment.append(editBtn, trashBtn);

    return fragment;
  };

  // I kinda feel like I am wrong here
  // Work is tough today so I will probably refactor this
  const updateRowData = ({ id, quote, author, source } = {}) => {
    const tableRow = document.getElementById(id);
    const quoteTd = tableRow.querySelector('[data-label="Quote"]');
    const authorTd = tableRow.querySelector('[data-label="Author"]');
    const sourceTd = tableRow.querySelector('[data-label="Source"]');

    quoteTd.textContent = quote;
    authorTd.textContent = author;
    sourceTd.textContent = source;
  };

  const deleteTableRow = (rowId) => {
    const tableRow = document.getElementById(rowId);
    tableRow.remove();
  };

  // Helper
  function isPlainObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  return {
    createTableRow,
    updateRowData,
    deleteTableRow,
    getTotalRows,
  };
}

const table = Table();

export default table;
