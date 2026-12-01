"use strict"
{

  let pError = document.createElement("p");
  pError.textContent = "El email introducido no es válido.";
  pError.classList.add("cError");
  let timeout = null;

  function validarEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const listaServidores = ["terra.es","google.com","marca.es","yahoo.es"];

    return emailRegex.test(email) && listaServidores.indexOf(email.split("@")[1].toLowerCase()) !== -1;
  };

  function setError() {
    if (document.body.contains(pError)) {
      pError.remove();
      clearTimeout(timeout);
    }

    form.insertAdjacentElement("afterend", pError)
    timeout = setTimeout(() => {
      pError.remove();
    }, 3000);
  }

  let form = document.getElementById("form-email");
  let email = form.email;
  
  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (e) => {
      if (validarEmail(email.value)) {
        form.submit();
      } else {
        setError();
        e.preventDefault();
      }
    })
  }

  if (email instanceof HTMLInputElement) {
    email.addEventListener("blur", () => {
      if (validarEmail(email.value)) {
        if (document.body.contains(pError)) {
          pError.remove();
          clearTimeout(timeout);
        }
      } else {
        setError();
      }
    })
  }
}