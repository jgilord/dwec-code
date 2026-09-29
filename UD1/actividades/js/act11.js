"use strict"
{
  // 11. Programa una función que determine si un número es par o impar, pe. miFuncion(29) devolverá Impar.

  function parImpar(num) {
    return num%2===0 ? "Par" : "Impar";
  }

  console.log(parImpar(4));
}