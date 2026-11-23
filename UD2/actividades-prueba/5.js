"use strict"
{
  // EXERCISE 5: Create a link to www.google.es before the first child of the H2 in exercise number two
  
  let numParagraphs = parseInt(prompt("Introduce un número de H2: ", 10));

  for (let i = 0; i < numParagraphs; i++) {
    let h2 = document.createElement("h2");
    h2.setAttribute("id", `h2-${i}`);
    let numAleatorio = Math.floor(Math.random() * 11);
    h2.innerHTML = `<b><i>José David</i></b> ${numAleatorio}`;
    document.body.append(h2);
  }

  let linkGoogle = document.createElement("a");
  linkGoogle.setAttribute("href", "https://www.google.es/");
  linkGoogle.textContent = "Enlace a Google";

  let primerH2 = document.querySelector("#h2-0");

  console.log(primerH2);
  primerH2.insertAdjacentElement("beforebegin", linkGoogle);
}