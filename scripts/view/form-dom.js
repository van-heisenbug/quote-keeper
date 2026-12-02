function FormDOm() {
  const getFormContainer = () => {
    return document.querySelector(".form-container");
  };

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
