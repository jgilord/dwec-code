"use strict"
{
  // 41. Programa una función que obtenga un numero aleatorio entre 501 y 600.
  
  function numeroAleatorio501a600() {
    return Math.floor(Math.random() * (600 - 501 + 1)) + 501;
  }

  console.log(numeroAleatorio501a600());
}xº