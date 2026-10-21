"use strict"
{
  // 41. Programa una función que obtenga un numero aleatorio entre 501 y 600.
  
  function numeroAleatorio501a600() {
    return Math.floor(Math.random() * (600 - 501 + 1)) + 501;
  }

  // Otra opcion para utilizarla mas veces
  function numAleatorioEntre(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }

  console.log(numeroAleatorio501a600());
  // console.log(numAleatorioEntero(1, 2));
}