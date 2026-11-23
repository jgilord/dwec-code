"use strict"
{
  let botonReaparecer = document.createElement("button");
  botonReaparecer.textContent = "Reaparecer Párrafos";

  document.body.appendChild(botonReaparecer);

  // Me hago un array donde poder guardar las referencias a todos los parrafos que voy a crear
  let parrafos = [];

  // For fijo que se recorre 3 veces para crear 3 párrafos iguales
  for (let i = 0; i < 3; i++) {
    let p = document.createElement("p");
    p.textContent = `Párrafo ${i+1}`;
    p.classList.add("parrafo")
    document.body.appendChild(p);
    parrafos.push(p);
  }

  // Con un forof me recorro todos mis parrafos y le agrego los 2 eventListener en cuestión.
  for (let parrafo of parrafos) {
    if (parrafo instanceof HTMLParagraphElement) {
      parrafo.addEventListener("mouseleave", () => {
        parrafo.classList.add("parrafo-oculto");
      })

      parrafo.addEventListener("dblclick", () => {
        parrafo.remove();
      })
    }
  }

  // Funcionalidad del botón de reaparecer
  botonReaparecer.addEventListener("click", () => {
    for (let parrafo of parrafos) {
      if (parrafo instanceof HTMLParagraphElement && parrafo.classList.contains("parrafo-oculto")) {
        parrafo.classList.remove("parrafo-oculto");
      }
    }
  })
}