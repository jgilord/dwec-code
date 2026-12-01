"use strict"
{
  function getRandomRGB() {
    return Math.floor(Math.random() * 256);
  }

  let inputNButtons = document.getElementById("nButtons");
  let createButton = document.querySelector(".createButtons");
  let resetButton = document.querySelector(".reset")

  // Los instance of los uso para el autocompletado que si no vscode no sabe
  if (inputNButtons instanceof HTMLInputElement && createButton instanceof HTMLButtonElement) {

    createButton.addEventListener("click", () => {
      if (!isNaN(inputNButtons.value) && inputNButtons.value > 0) {

        // For para el número de botones introducidos
        for (let i = 0; i < inputNButtons.value; i++) {
          let rgb = `rgb(${getRandomRGB()}, ${getRandomRGB()}, ${getRandomRGB()})`;

          let btnColor = document.createElement("button");
          btnColor.textContent = rgb;
          btnColor.style.backgroundColor = rgb;
          // La clase para poder cogerlos todos al reiniciar.
          btnColor.classList.add("btnColor");

          btnColor.addEventListener("click", (e) => {
            document.body.style.backgroundColor = rgb;
          })

          createButton.insertAdjacentElement("afterend", btnColor);
        }
      }
    })
  }

  if (resetButton instanceof HTMLButtonElement && inputNButtons instanceof HTMLInputElement) {
    resetButton.addEventListener("click", () => {
      let buttonsColor = document.querySelectorAll(".btnColor");

      // Para cada botón lo quito si no hay ninguno pues a ninguno.
      for (const btn of buttonsColor) {
        btn.remove();
      }

      // Pongo el fondo con un color random.
      document.body.style.backgroundColor = `rgb(${getRandomRGB()}, ${getRandomRGB()}, ${getRandomRGB()})`;

      // En el video se ve que al reiniciar se vacia el input, en la practica no lo pone
      // por eso lo dejo comentado, si se quiere es descomentar la linea de abajo y ya estaría hecho
      // inputNButtons.value = "";
    })
  }
}