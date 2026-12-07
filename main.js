import addQuoteController from "./scripts/controller/add-quote-controller.js";
import deleteAllQuotesController from "./scripts/controller/delete-all-quotes-controller.js";
import modalController from "./scripts/controller/modal-controller.js";
import randomQuoteController from "./scripts/controller/random-quote-controller.js";
import tableController from "./scripts/controller/table-controller.js";
import trashedQuotesController from "./scripts/controller/trashed-quotes-controller.js";

addQuoteController.init();
randomQuoteController.init();
trashedQuotesController.init();
deleteAllQuotesController.init();
tableController.init(); // This here currently contains the first local storage retrieval - TODO - need to check if this is right
modalController.init();
