"use stric"
{
  let boton5 = document.querySelector("#idBoton5");
  console.log(boton5);

  // let p = document.createElement("p");
  // boton5.insertAdjacentElement("afterend", p);
  // p.innerHTML = `Coordenadas: (<b>0</b>,<b>0</b>)`

  // boton5.addEventListener("mousemove", (e) => {
  //   console.log(e);
  //   console.log("button:", e.button);
  //   console.log("x:", e.x); // Coordenadas respecto a window
  //   console.log("y:", e.y); // Coordenadas respecto a window

  //   console.log("clientX:", e.clientX); // Coordenadas respecto a window
  //   console.log("clientY:", e.clientY); // Coordenadas respecto a window

  //   console.log("offsetX:", e.offsetX); // Coordenadas respecto al propio elemento
  //   console.log("offsetY:", e.offsetY); // Coordenadas respecto al propio elemento
  //   p.innerHTML = `Coordenadas: (<b>${e.offsetX}</b>,<b>${e.offsetY}</b>)`
  //   // p.innerHTML = `Coordenadas: (<b>${e.screenX}</b>,<b>${e.screenY}</b>)`
  // })

  let mostrarMensaje = (e) => {
    // console.log(e.type);
    if (e instanceof Event) {
      if (e.type === "keyup") {
        console.log(e.key);
      } else if (e.type === "click") {
        console.log(e.clientX);
        console.log(e.clientY);
        console.log(e.button);
        console.log(e.detail);
        console.log("Ctrl ->", e.ctrlKey);
        console.log("Alt ->", e.altKey);
        console.log("Shift ->", e.shiftKey);
        console.log(e.target); // HTMLElement del que ha hecho el evento
        console.log(e.target.id);
        console.log(e.target.name);
        console.log(e.target.textContent);
      } else if (e.type === "dblclick") {
        console.log("=== DOBLE CLICK ===");
        console.log(this);
        console.log(e.target.id);
      } else if (e.type === "contextmenu") {
        console.log("=== CONTEXT MENU ===");
        e.preventDefault();
        console.log(e.target.id);
      }
    }
  }

  if (boton5 instanceof HTMLButtonElement) {
    boton5.addEventListener("click", (e) => mostrarMensaje(e), {once: true}); // Una unica vez
    boton5.addEventListener("dblclick", (e) => mostrarMensaje(e));
    boton5.addEventListener("keyup", (e) => mostrarMensaje(e));
    boton5.addEventListener("contextmenu", (e) => mostrarMensaje(e));
    boton5.addEventListener("contextmenu", (e) => console.log("Click con el botón derecho"), {capture: true}); // Para que se ejecute el primero
  }

  /**
    * LISTA DE EVENTOS:
    onfocus: al obtener un foco. 
    onblur: al salir del foco de un elemento.
    onchange: al hacer un cambio en un elemento.
    onclick: al hacer un click en el elemento.
    ondblclick: al hacer doble click en un elemento.
    onkeydown: al pulsar una tecla (sin soltarla).
    onkeyup: al soltar una tecla pulsada.
    onkeypress: al pulsar una tecla.
    onload: al cargarse una página.
    onunload: al descargarse una página (salir de ella).
    onmousedown: al hacer clic de ratón (sin soltarlo).
    onmouseup: al soltar el botón del ratón previamente pulsado.
    onmouseover: al entrar encima de un elemento con el ratón.
    onmouseout: al salir de encima de un elemento con el ratón.
    onsubmit: al enviar los datos de un formulario.
    onreset: al resetear los datos de un formulario.
    onselect: al seleccionar un texto.
    onresize: al modificar el tamaño de la página del navegador. 
    contextmenu: al hacer click con el botón derecho.
  */

  // Nose no va
  document.addEventListener("onunload", (e) => alert("NOOOOOOOOOOOOOOOOOOOOOOO"));
}