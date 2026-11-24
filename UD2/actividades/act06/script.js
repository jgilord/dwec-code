"use strict"
{
  let buttonComenzar = document.createElement("button");
  buttonComenzar.textContent = "Comenzar Saludos";
  let buttonParar = document.createElement("button");
  buttonParar.textContent = "Parar Saludos";
  document.body.append(buttonComenzar, buttonParar);

  let intervalo = null;

  buttonComenzar.addEventListener("click", (e) => {
    if (!intervalo) {
      // console.log("Mensajes activados");
      intervalo = setInterval(() => {
        alert("Hola");
      }, 5000);
    }
  })

  buttonParar.addEventListener("click", (e) => {
    if (intervalo) {
      // console.log("Mensajes desactivados");
      clearInterval(intervalo);
      intervalo = null;
    }
  })
}