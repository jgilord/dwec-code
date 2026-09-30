"use strict"
{
  // 17. Programa una función que cuente el número de caracteres de una cadena de texto, pe. miFunción("Hola Mundo") devolverá 10.


  function longitudCadena(string) {
    if (typeof string === "string") {
      return string.length;
    }
  }

  console.log(longitudCadena("Hola Mundo"));
}