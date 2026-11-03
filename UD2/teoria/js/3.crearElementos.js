"use strict"
{
  // Crear comentario
  let comentario = document.createComment("Comentario desde JS");
  let nodoTexto = document.createTextNode("Esto es un texto");

  // True para clonar todo el arból, los elementos hijos de él.
  let otroNodoTexto = nodoTexto.cloneNode(true);

  console.log(comentario.isConnected);

  let nuevoDiv = document.createElement("div");
  nuevoDiv.textContent = "Nuevo div";
  let nuevoDiv2 = document.createElement("div");
  nuevoDiv2.textContent = "Nuevo div 2";

  // Meter un div dentro de otro
  nuevoDiv.append(nuevoDiv2);

  console.log(nuevoDiv2);

  let nuevoDiv3 = nuevoDiv.cloneNode(true);
  console.log(nuevoDiv3);

  nuevoDiv.textContent += "Otro texto";

  console.log("=== nuevoDiv y nuevoDiv3 ===")
  console.log(nuevoDiv);
  console.log(nuevoDiv3);

  console.log("=== createElement('img') ===")
  let nuevoImg = document.createElement("img");

  console.log(nuevoImg)

}