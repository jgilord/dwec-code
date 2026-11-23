"use strict"
{
  let cajaRoja = document.querySelector(".cajaRoja");
  let cajaAzul = document.querySelector(".cajaAzul");
  let contenedor = document.querySelector(".contenedor");

  let cajaArrastrada = null;

  if (cajaRoja instanceof HTMLDivElement) {
    cajaRoja.addEventListener("dragstart", (e) => {
      console.log("dragstart: Caja Roja");
      cajaArrastrada = e.target;
    })

    cajaRoja.addEventListener("drag", () => {
      console.log("drag: Caja Roja")
    })

    cajaRoja.addEventListener("dragend", () => {
      console.log("dragend: Caja Roja")
    })
  }
  
  if (cajaAzul instanceof HTMLDivElement) {
    cajaAzul.addEventListener("dragstart", (e) => {
      console.log("dragstart: Caja Azul")
      cajaArrastrada = e.target;
    })

    cajaAzul.addEventListener("drag", () => {
      console.log("drag: Caja Azul")
    })

    cajaAzul.addEventListener("dragend", () => {
      console.log("dragend: Caja Azul")
    })
  }
  
  if (contenedor instanceof HTMLDivElement) {
    contenedor.addEventListener("dragenter", () => {
      console.log("dragenter: contenedor");
      contenedor.classList.add("contenedor-sobre");
    })

    contenedor.addEventListener("dragleave", () => {
      console.log("dragleave: contenedor");
      contenedor.classList.remove("contenedor-sobre");
    })

    contenedor.addEventListener("dragover", (e) => {
      e.preventDefault();
      console.log("dragover: contenedor");
    })

    contenedor.addEventListener("drop", (e) => {
      // Para poder hacer drop hay que prevenir el comportamiento default del dragover.
      console.log("drop: contenedor");
      contenedor.insertAdjacentElement("afterbegin", cajaArrastrada);
      contenedor.classList.remove("contenedor-sobre");
      if (contenedor.children.length === 2) {
        let h1 = document.createElement("h1");
        h1.textContent = "Felicidades!!!!";
        contenedor.insertAdjacentElement("afterend", h1);
      }
    })
  }
}