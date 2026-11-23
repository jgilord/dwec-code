"use strict"
{
  let papelera = document.querySelector(".papelera");
  let bolaPapel = document.querySelector(".bolaPapel");

  if (papelera instanceof HTMLImageElement && bolaPapel instanceof HTMLImageElement) {
    let elementoDraggeado = null;

    bolaPapel.addEventListener("dragstart", (e) => {
      elementoDraggeado = e.target;
    })

    papelera.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    papelera.addEventListener("drop", (e) => {
      console.log(elementoDraggeado);
      elementoDraggeado.remove();
      papelera.src = "images/PapeleraLlena.png";
    })
  }
}