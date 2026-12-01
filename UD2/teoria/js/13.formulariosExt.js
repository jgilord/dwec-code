"use strict"
{
  let form = document.querySelector("#idForm");

  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let res = true;

      let passwd = form.idPassword;
      if (!validarPasswd(passwd.value)) {
        mostrarMensajeError("El formato de la contraseña es incorrecto.", passwd);
        res = false;
      }

      
      let texto = form.idTexto;
      if (!validarTexto(texto.value)) {
        mostrarMensajeError("La longitud del texto debe estar entre 5 y 10.", texto);
        res = false;
      }
      
      let email = form.idEmail;
      if (!validarEmail(email.value)) {
        mostrarMensajeError("El email no tiene un formato válido.", email);
        res = false;
      }

      if (res) {
        alert("Se envia");
        // form.submit();
      }
    })
  }

  function validarPasswd(passwd) {
    let res = 0;

    res += /^.{4,8}$/.test(passwd) ? 1 : 0;
    res += /[a-zñ]/.test(passwd) ? 1 : 0;
    res += /[A-ZÑ]/.test(passwd) ? 1 : 0;
    res += /[0-9]/.test(passwd) ? 1 : 0;
    res += /[^a-zA-Z0-9ñÑ\s]/.test(passwd) ? 1 : 0;

    return res === 5;
  }

  function validarTexto(texto) {
    if (typeof texto === "string") {
      return texto.length >= 5 && texto.length <= 10;
    }
  }

  function validarEmail(email) {
    return /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(email);
  }

  function mostrarMensajeError(mensaje, elemento) {
    if (typeof mensaje === "string" && elemento instanceof HTMLElement) {
      let p = document.createElement("p");
      p.textContent = mensaje;
      p.classList.add("error");
      elemento.insertAdjacentElement("afterend", p);

      setTimeout(() => {
        p.remove();
      }, 3000);
    }
  }
}