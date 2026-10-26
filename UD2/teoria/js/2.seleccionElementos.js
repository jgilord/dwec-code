"use strict"
{
  console.log("\n--- getElementsByTagName ---");
  let listas = document.getElementsByTagName("ul");

  for (const elem of listas) {
    console.log(elem);
    console.log(elem.textContent);

    let elementosLista = elem.textContent.trim().split("\n").map(e => e.trim());
    console.log(elementosLista)
  }
  
  console.log("\n--- getElementsByClassName ---");
  listas = document.getElementsByClassName("cListaVehiculos");

  for (const elem of listas) {
    console.log(elem);
  }

  console.log("\n--- getElementsByName ---");
  listas = document.getElementsByName("nLista");

  listas.forEach(e => console.log(e));

  console.log("\n--- getElementById ---");
  const elemento = document.getElementById("idCiclomotores");

  console.log(elemento);
}