//
function TableDom() {
  const tableContainer = document.getElementById("quote-table-container");
  const tableBody = document.getElementById("quote-table__body");

  return {
    tableContainer,
    tableBody,
  };
}

const tableDom = TableDom();

export default tableDom;
