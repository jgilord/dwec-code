"use strict"
{
  const indiceValidoDNI = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E'];
  
  function validarDNI(DNI) {
    let res = false;

    if (typeof DNI === "string" && /^[0-9]{8}[A-Z]$/i.test(DNI)) {
      let restoDNI = parseInt(DNI)%23;

      // Comparo el índice válido con la última letra del DNI en mayúsculas
      res = indiceValidoDNI[restoDNI] === DNI.substring(DNI.length-1).toUpperCase();
    }

    return res;
  }

  let pError = document.createElement("p");
  pError.textContent = "El DNI introducido no es válido.";
  pError.classList.add("cError");
  let timeout = null;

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

  let form = document.getElementById("form-dni");
  let dni = form.dni;

  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (e) => {
      if (validarDNI(dni.value)) {
        form.submit();
      } else {
        e.preventDefault();
        setError();
      }
    })
  }

  if (dni instanceof HTMLInputElement) {
    dni.addEventListener("blur", (e) => {
      if (validarDNI(dni.value)) {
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