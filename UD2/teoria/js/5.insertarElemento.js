"use strict"
{
  /**
   * textContent : texto sin formato: contenido de texto
   * innerHTML : texto con formato: contenido HTML
   * outerHTML : texto con formato y etiquetas HMTL: contenido HTML y conteneder HTML
   * 
   * ESTOS 3 MÉTODOS SON ACONSEJABLES PARA REEMPLAZAR/INSERTAR PEQUEÑOS TEXTOS, NO ESTRUCTURAS GRANDES
  */

  let miDiv = document.querySelector("#idDiv1");
  console.log(miDiv);

  miDiv.textContent = "<b>Texto del div 1</b>"; // Esto no va para meter mas etiquetas
  miDiv.innerHTML = "<b>Texto del div 1</b>";
  miDiv.innerHTML += "<br>";
  miDiv.innerHTML += "<i>Texto en italica</i>";

  // Solo texto
  console.log('Solo texto:', miDiv.textContent);

  // Texto con etiquetas
  console.log('Texto con etiquetas:', miDiv.innerHTML);

  // Texto con etiqutas + su padre
  console.log('Texto con etiqutas + su padre:', miDiv.outerHTML);

  /**
   * https://developer.mozilla.org/en-US/docs/Web/API/Element/append
   * append vs appendChild:
   * 1) append inserta un Node o un String (uno o varios a la vez, dados en un array)
   * 1) appendChild solo inserta Node (1 a la vez)
   * 2) append no devuelve nada
   * 2) y appendChild devuelve el Node insertado
  */

  let miImagen = document.createElement("img");
  miImagen.setAttribute("src", "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg");
  miImagen.style.setProperty("width", "50px");
  document.body.append(miImagen);

  console.log(miImagen.isConnected);

  let miDiv2 = document.createElement("div");
  miDiv2.style.setProperty("background-color", "blue");
  let miParrafo = document.createElement("p");
  miParrafo.textContent = "Soy el parrafo de div2";

  miDiv2.append(miParrafo);
  
  document.body.append(miDiv2);

  // Despues del último hijo del nodo
  // miDiv2.append(miImagen);

  // Antes del primer hijo del nodo
  // miDiv2.prepend(miImagen);

  // Antes del nodo
  // miDiv2.before(miImagen);

  // Despues del nodo
  // miDiv2.after(miImagen);

  /**
   * insertAdjacent: 3 versiones:
   *  insertAdjacentElement (insertPosition, HTMLElement) : para insertar un Element
   *  insertAdjacentHTML(insertPosition, string)          : para insertar código HTML (similar a innerHTML)
   *  insertAdjacentText(inserPosition, string)           : para insertar texto (similar a textContent)
   * 
   * llevan 2 parámetros:
   *  parámetro1:
   *    posición donde va insertado el contenido.
   *    beforebegin: el contenido se inserta ANTES de la etiqueta HTML de apertura
   *    afterbegin:  el contenido se inserta DENTRO de la etiqueta HTML, antes de su primer hijo
   *    beforeend:   el contenido se inserta DENTRO de la etiqueta HTML, después de su último hijo (=appendChild())
   *    afterend:    el contenido se inserta DESPUÉS de la etiqueta HTML de cierre
   *  parámetro2:  el contenido que se inserta
  */

  miDiv2.insertAdjacentElement("beforebegin", miImagen);

  let pBienvenida = document.getElementById("pBienvenido");
  console.log(pBienvenida);

  pBienvenida.insertAdjacentElement("afterend", miImagen);
}