"use strict"
{
  let contenedor = document.querySelector(".contenedor");

  const numFilas = 10;
  const numColumnas = 10;

  function esPrimo(num) {
    let res = false;

    if (typeof num === "number" && num > 1) {
      res = true;
      
      for (let i = 2; i < num && res; i++) {
        if (num % i === 0) {
          res = false;
        }        
      }
    }

    return res;
  }

  // Los instance of para que el vscode sepa que es un div y autocomplete.
  if (contenedor instanceof HTMLDivElement) {
    // Esto para definir las filas y columnas con el grid que por practicar para diseño lo he hecho asi.
    contenedor.style.gridTemplateColumns = `repeat(${numColumnas}, 1fr)`;
    contenedor.style.gridTemplateRows = `repeat(${numFilas}, 1fr)`;

    for (let i = 0; i < numFilas*numColumnas; i++) {
      let num = document.createElement("div");

      // Me he complicado un poco yo solo pero bueno dentro de los divs de cada numero meto el numero realmente en un span para poder centrarlo
      let numSpan = document.createElement("span");
      num.classList.add("num");
      numSpan.textContent = i+1;
      num.appendChild(numSpan);

      contenedor.appendChild(num);
    }
  }

  let botonCalcular = document.querySelector("#botonCalcular");
  let botonReiniar = document.querySelector("#botonReiniar");
  let divNumeros = document.querySelectorAll(".num");

  if (botonCalcular instanceof HTMLButtonElement) {
    botonCalcular.addEventListener("click", () => {
      for (const divNum of divNumeros) {
        if (divNum instanceof HTMLDivElement) {
          let num = parseInt(divNum.children.item(0).textContent);
          if (esPrimo(num)) {
            divNum.classList.add("num-primo");
          }
        }
      }
    })
  }

  if (botonReiniar instanceof HTMLButtonElement) {
    botonReiniar.addEventListener("click", () => {
      for (const divNum of divNumeros) {
        if (divNum instanceof HTMLDivElement && divNum.classList.contains("num-primo")) {
          divNum.classList.remove("num-primo");
        }
      }
    })
  }
}