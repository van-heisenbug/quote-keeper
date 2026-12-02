function FormDOm() {
  const getFormContainer = () => {
    return document.querySelector(".form-container");
  };

  return {
    getFormContainer,
  };
}

const formDom = FormDOm();

export default formDom;
