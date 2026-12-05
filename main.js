import addQuoteController from "./scripts/controller/add-quote-controller.js";
import deleteAllQuotesController from "./scripts/controller/delete-all-quotes-controller.js";
import modalController from "./scripts/controller/modal-controller.js";
import tableController from "./scripts/controller/table-controller.js";

addQuoteController.init();
deleteAllQuotesController.init();
tableController.init(); // This here currently contains the first local storage retrieval - TODO - need to check if this is right
modalController.init();
