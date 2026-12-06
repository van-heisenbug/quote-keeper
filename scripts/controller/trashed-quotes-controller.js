import modal from "../view/modal.js";

function TrashedQuotesController() {
  const trashedQuotesBtn = document.getElementById(
    "random-quote__trash-quotes-btn",
  );

  const init = () => {
    if (!trashedQuotesBtn) {
      throw new Error("This DOM node does not exist on your HTML yet!");
    }

    const bt = document.createElement("button");
    bt.textContent = "test";

    // TODOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO

    trashedQuotesBtn.addEventListener("click", (e) => {
      // Create a dom to display all trashed quotes
      // inject to the modal
      // show the modal
      modal.open({
        contentToRender: bt,
        contentType: "table",
      });
      // add listeners
    });
  };

  return {
    init,
  };
}

const trashedQuotesController = TrashedQuotesController();

export default trashedQuotesController;
