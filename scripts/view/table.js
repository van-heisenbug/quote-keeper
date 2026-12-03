// {
/* <tr class="quote-table__row">
  <td data-label="ID">c3f1a2b4-0d5e-4b7a-9c1e-2f8d6a7b3e10</td>
  <td data-label="Quote">
    To love what you do, you have to love yourself first.
  </td>
  <td data-label="Author">Albert The Who</td>
  <td data-label="Source">Movie - Tropic Thunder</td>
  <td data-label="Date Added">May 2, 2025</td>
  <td class="quote-table__action">
    <button type="button" class="quote-table__edit-btn" aria-label="Edit quote">
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height="24px"
        width="24px"
        fill="currentColor"
      >
        <path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z" />
      </svg>
    </button>
    <button
      type="button"
      class="quote-table__trash-btn"
      aria-label="Delete quote"
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height="24px"
        width="24px"
        fill="currentColor"
      >
        <path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z" />
      </svg>
    </button>
  </td>
</tr>; */
// }

function Table() {
  const tableHeaderMap = {
    id: "ID",
    quote: "Quote",
    author: "Author",
    source: "Source",
    dateAdded: "Date Added",
    actions: "Actions",
  };

  // Expects an object
  const createTableRow = (rawQuote) => {
    const quote = isPlainObject(rawQuote) ? rawQuote : {};

    // Create an array for looping
    const columnKeys = Object.keys(tableHeaderMap);

    const fragment = document.createDocumentFragment();

    const tr = document.createElement("tr");
    tr.classList.add("quote-table__row");

    // For each column key - currently (6) including "Actions" column
    columnKeys.forEach((key) => {
      // Build the DOM nodes
      const td = document.createElement("td");

      // Checks the exception first and exist early because Claude gave me a CSS that I have to adapt to
      if (key === "actions") {
        td.classList.add("quote-table__action");
        return; // Stop the current callback function in the loop so action td never gets data-label
      }

      // Everything else reaches this line and gets a data-label
      td.dataset.label = tableHeaderMap[key];
    });
  };

  const createSvg = (pathData) => {
    // create a namespace
    const nameSpace = "http://www.w3.org/2000/svg";

    const fragment = document.createDocumentFragment();

    // create an svg namespace
    const svg = document.createElementNS(nameSpace, "svg");

    // set the svg attribute - will refactor this if needed - TODO?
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

  // Helper
  function isPlainObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  return {
    createTableRow,
  };
}

const table = Table();

export default table;
