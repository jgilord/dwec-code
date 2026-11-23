"use strict"
{
  let cajas = document.querySelectorAll(".caja");

  let elementoDrageado = null;

  for (const element of cajas) {
    if (element instanceof HTMLDivElement) {
      element.addEventListener("dragstart", (e) => {
        elementoDrageado = e.target;
      })

      element.addEventListener("dragover", (e) => {
        e.preventDefault();
      })

      element.addEventListener("drop", () => {
        if (elementoDrageado !== null && elementoDrageado instanceof HTMLDivElement) {
          // He intentado hacerlo por el tamaño, viendo que puedo leer el tamaño de un div y de otro con clientHeight/Width pero
          // claro permite que el cubo rojo se meta en el cubo azul porque es mas pequeño

          // console.log("Div Dropeado:", elementoDrageado.clientHeight, elementoDrageado.clientWidth);
          // console.log("Div:", element.clientHeight, element.clientWidth);
          // if (element.clientHeight > elementoDrageado.clientHeight && element.clientWidth > elementoDrageado.clientWidth) {
          //   console.log("cabe");
          //   element.appendChild(elementoDrageado);
          // }

          if (elementoDrageado.classList.item(1) === "cajaPeque" && element.classList.item(1) === "cajaMedia") {
            element.appendChild(elementoDrageado);
          }

          if (elementoDrageado.classList.item(1) === "cajaMedia" && element.classList.item(1) === "cajaGrande") {
            element.appendChild(elementoDrageado);
          }
        }
      })
    }
  }
}