"use strict"
{
  // EXERCISE 2: Using prompt, ask a number N to an user and create in DOM N H2 elements writing your name in bold and italic + a random number between 0 and 10 in each H2.

  let numParagraphs = parseInt(prompt("Introduce un número de H2: "));

  for (let i = 0; i < numParagraphs; i++) {
    let h2 = document.createElement("h2");
    let numAleatorio = Math.floor(Math.random() * 11);
    h2.innerHTML = `<b><i>José David</i></b> ${numAleatorio}`;
    document.body.append(h2);
  }
}