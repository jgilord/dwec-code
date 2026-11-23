"use strict"
{
  // EXERCISE 4: Create an image and put it after the last random number in exercise number one.
  
  let numParagraphs = parseInt(prompt("Introduce un número de parrafos: ", 10));

  for (let i = 0; i < numParagraphs; i++) {
    let parrafo = document.createElement("p");
    let numAleatorio = Math.floor(Math.random() * 11);
    parrafo.setAttribute("class", "ej4")
    parrafo.textContent = numAleatorio;
    document.body.append(parrafo);
  }
  
  let parrafos = document.querySelectorAll(".ej4");

  let miImagen = document.createElement("img");
  miImagen.setAttribute("src", "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg");

  parrafos.item(parrafos.length-1).insertAdjacentElement("afterend", miImagen);
}