// This factory uses closure to keep track of the dom queries/references
// Because the form DOM is dynamically loaded
// Or gets destroyed and re-injected dynamically

function FormDOm() {
  const getFormContainer = () => {
    return document.querySelector(".form-container");
  };

  // Returns an array copy of the nodelist
  // Since it's a shallow copy, the data inside the array copy still references the same DOM nodes
  const getFormInputFields = () => {
    const [...formInputs] = getFormContainer().querySelectorAll("input");
    return formInputs;
  };

  return {
    getFormContainer,
    getFormInputFields,
  };
}

const formDom = FormDOm();

export default formDom;
