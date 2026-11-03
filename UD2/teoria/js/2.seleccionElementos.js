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
  const elementoCiclo = document.getElementById("idCiclomotores");

  console.log(elementoCiclo);

  console.log("\n--- querySelector ---");
  const elementoPorP = document.querySelector("p");

  console.log(elementoPorP);
  console.log(elementoPorP.textContent);

  console.log("\n--- querySelector por id ---");
  const elementoCoches = document.querySelector("#idCoches");

  console.log(elementoCoches);

  console.log("\n--- querySelector por class ---");
  const elementoListaVehiculos = document.querySelector(".cListaVehiculos");

  console.log(elementoListaVehiculos);

  console.log("\n--- querySelector por name ---");
  const elementoPorName = document.querySelector("[name='nLista']");

  console.log(elementoPorName);

  console.log("\n--- querySelectorAll por name ---");
  const elementosPorName = document.querySelectorAll("[name='nLista']");

  console.log(elementosPorName);
}