"use strict"
{
  let nuevoDiv = document.createElement("div");

  nuevoDiv.id = "idDiv1";
  nuevoDiv.className = "claseDiv1";
  nuevoDiv.style = "color: red;";

  nuevoDiv.classList.add = "claseDiv2";

  console.log(nuevoDiv);

  let nuevoParrafo = document.createElement("p");
  nuevoParrafo.setAttribute("id", "idP");
  nuevoParrafo.setAttribute("name", "nameParrafo");
  // nuevoParrafo.name = "nameParrafo"; // Esto no se puede

  nuevoParrafo.setAttribute("class", "claseParrafo");
  nuevoParrafo.setAttribute("style", "color: red;");

  console.log(nuevoParrafo);
  console.log("nuevoParrafo tiene atributos?", nuevoParrafo.hasAttributes());
  console.log("nuevoParrafo tiene id?", nuevoParrafo.hasAttribute("id"));
  console.log("atributos de nuevoParrafo:", nuevoParrafo.getAttributeNames());

  nuevoParrafo.removeAttribute("style");
  console.log(nuevoParrafo);

  console.log("nuevoParrafo.getAttribute('id'):", nuevoParrafo.getAttribute("id"))

  let nuevoParrafoId = nuevoParrafo.getAttributeNode("id");
  console.log("nuevoParrafo.getAttributeNode('id'):", nuevoParrafoId);

  let textoDelParrafo = document.createTextNode("Hola");
  nuevoParrafo.append(textoDelParrafo);
  let nuevoDivConNuevoPar = nuevoDiv.appendChild(nuevoParrafo);

  console.log(nuevoDiv);
  console.log(nuevoDivConNuevoPar);

  document.body.append(nuevoDiv);

  // Poner atributo
  nuevoParrafo.setAttribute("saludar", "hola");
  nuevoParrafo.setAttribute("insultar", "feo");
  console.log(nuevoParrafo.getAttributeNames());

  // Quitar atributo
  nuevoParrafo.removeAttribute("saludar");
  console.log(nuevoParrafo.getAttributeNames());

  // Quitar atributo con nodo
  let nodoAtributoEliminado = nuevoParrafo.removeAttributeNode(nuevoParrafo.getAttributeNode("insultar"));
  console.log(nuevoParrafo.getAttributeNames());

  // Obtener 
  let attr1 = nuevoParrafo.getAttributeNode("id");
  let attr2 = nuevoParrafo.getAttribute("id");
  let attr3 = nuevoParrafo.id;

  console.log("attr1:", attr1);
  console.log("attr2:", attr2);
  console.log("attr3:", attr3);

  // Para atributos no standart se usan los atributos data
  let enlace = document.querySelector(".enlace");
  console.log(enlace.dataset);

  enlace.setAttribute("data-fono", "no tenemos");
  enlace.setAttribute("data-description", "buenassssss");
  console.log(enlace.dataset);

  enlace.dataset.description = "hoy es martes";
  console.log(enlace.dataset);

  // Coger un atributo data
  console.log(enlace.getAttribute("data-id"));

  // Atributos CSS
  console.log(enlace.style);
  console.log(enlace.style.backgroundColor);
  console.log(enlace.style.color);

  enlace.style.setProperty("text-decoration", "none");
  enlace.style.textDecoration = "underline"
  console.log(enlace.style);

  enlace.style.setProperty("background-color", "red");
  console.log(enlace.style);

  enlace.style.display = "inline-block";
  enlace.style.width = "50%";
  enlace.style.textAlign = "center";

  // Coger HTML completo
  let html = document.documentElement;
  html.style.backgroundColor = "#467f00";

  // Coger por ID
  let H3 = document.querySelector("#miH3");
  console.log(H3);
  H3.classList.add("cUno");
  H3.classList.add("cDos");
  console.log('H3.classList.add("cUno"):', H3.classList.value.split(" "));
  H3.classList.remove("cDos");
  console.log('H3.classList.remove("cDos"):', H3.classList.value.split(" "));
  H3.classList.toggle("cUno");
  console.log('H3.classList.toggle("cUno"):', H3.classList.value.split(" "));
  H3.classList.toggle("cUno");
  console.log("H3.classList.toggle('cUno'):", H3.classList.value.split(" "));

  console.log(H3.classList);
  console.log(H3.classList[0]); // Devuelve un DOMTokenList
  console.log(H3.classList.item(0)); // Devuelve la string

  console.log(H3.classList.contains("cUno") ? "Contiene cUno" : "No contiene cUno");
  H3.classList.replace("cUno", "otra");
  console.log('H3.classList.replace("cUno", "otra")', H3.classList.value.split(" "));
}