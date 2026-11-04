"use strict"
{
  // EXERCISE 1: Using prompt, ask a number N to an user and create in DOM N paragraphs with a random number between 0 and 10 each one (both included).

  let numParagraphs = parseInt(prompt("Introduce un número de parrafos: "));

  for (let i = 0; i < numParagraphs; i++) {
    let parrafo = document.createElement("p");
    let numAleatorio = Math.floor(Math.random() * 11);
    parrafo.textContent = numAleatorio;
    document.body.append(parrafo);
  }
}