"use strict"
{
  let body = document.body;

  let p = document.createElement("p");
  p.textContent = "Mueve el ratón por pantalla";
  body.appendChild(p);

  body.addEventListener("mousemove", (e) => {
    // Como dice posicion EN PANTALLA yo he usado el screen pero al colocar el ratón en 0, 0 no esta realmente en 0, 0.
    p.textContent = `[${e.screenX}, ${e.screenY}]`

    // Con x e y base si esta el ratón en 0, 0 en la esquina.
    // p.textContent = `[${e.x}, ${e.y}]`
  })
}