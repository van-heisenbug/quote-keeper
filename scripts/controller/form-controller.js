import form from "../view/form.js";

function FormController() {
  const init = () => {
    if (form.getIsCreated) {
      // Attach the listener
    }
  };

  const destroy = () => {};

  return { init, destroy };
}
