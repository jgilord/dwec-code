"use strict"
{
  // 21. Programa una función que invierta las palabras de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá "odnuM aloH".

  function stringReverse(string) {
    let res = null;

    if (typeof string === "string") {
      res = string.split("").reverse().join("");
    }

    return res;
  }

  console.log(stringReverse("Hola mundo"));
}