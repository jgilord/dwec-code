"use strict"
{
  let form = document.querySelector("#idFormulario");

  if (form instanceof HTMLFormElement) {
    let datos = new FormData(form);
    // console.log(datos.get("nombre"));
    // console.log(datos.get("edad"));
    // console.log(datos.get("email"));

    console.log(Array.from(datos.entries()))

    for (let campo of datos.entries()) {
      console.log(campo);
    }


    form.addEventListener("submit", (e) => {
      let datosActuales = new FormData(form);

      if (validarEdad(datosActuales.get("edad"))) {

      } else {
        e.preventDefault();
        mostrarMensajeError("La edad no es válida", document.getElementById("idBtnEnviar"));
      }
    })
  }

  let validarEdad = function(edad) {
    return edad%2 === 0;
  }


  function mostrarMensajeError(str, elemento) {
    if (typeof str === "string" && elemento instanceof HTMLElement) {
      let p = document.createElement("p");
      p.classList.add("cError");
      p.textContent = str;

      elemento.insertAdjacentElement("afterend", p);
      setTimeout( () => {
        alerta.remove();
      }, 3000)
    }
  }
}