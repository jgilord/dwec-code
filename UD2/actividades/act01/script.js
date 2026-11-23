"use strict"
{
  let nuevoElementoBoton = document.createElement("button");
  nuevoElementoBoton.textContent = "Nuevo Elemento";
  // nuevoElementoBoton.id = "nuevoElemento"; // Por si acaso hace falta la ID en un futuro se puede dejar esta línea.

  let eliminarElementoBoton = document.createElement("button");
  eliminarElementoBoton.textContent = "Eliminar Elemento";
  // eliminarElementoBoton.id = "eliminarElemento"; // Por si acaso hace falta la ID en un futuro se puede dejar esta línea.
  
  let listaElementosUl = document.createElement("ul");
  // listaElementosUl.id = "listaElementosUl"; // Por si acaso hace falta la ID en un futuro se puede dejar esta línea.

  document.body.append(nuevoElementoBoton, eliminarElementoBoton, listaElementosUl);

  nuevoElementoBoton.addEventListener("click", () => {
    let li = document.createElement("li");
    li.textContent = Math.floor(Math.random() * (101 - 1) + 1);

    listaElementosUl.append(li);
  })

  eliminarElementoBoton.addEventListener("click", () => {
    let lis = listaElementosUl.children;

    if (lis.length > 0) {
      lis.item(lis.length-1).remove();
    }
  })
}