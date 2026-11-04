"use strict"
{
  /**
    * LOS NODOS REALMENTE NO SE ELIMINAN, SINO QUE SE DESCONECTAN DEL DOM
    * A partir de la página 20.
    * remove()
    * removeChild (nodoHijo)
    * replaceChild(nodoNuevo,nodoAntiguo)
  */

  let miElemento = document.querySelector("#miH3");
  miElemento.remove();  

  let miUl3 = document.querySelector("#idCoches");
  // miUl3.remove();
  
  // Hijos de un miUl3 con .children[i];
  let hijoEliminado = miUl3.removeChild(miUl3.children[0]);

  miUl3.replaceChild(hijoEliminado, miUl3.children[0]);
  
}