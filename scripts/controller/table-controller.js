/* VIEW */
import tableDom from "../view/table-dom.js";

function TableController() {
  const init = () => {
    tableDom.tableContainer.addEventListener("click", (e) => {});
  };

  return {
    init,
  };
}

const tableController = TableController();

export default tableController;
