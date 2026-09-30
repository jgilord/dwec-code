"use strict"
{
  // 18. Programa una función que te devuelva el texto recortado según el número de caracteres indicados, pe. miFunción("Hola Mundo", 4) devolverá "Hola".

  function recortarCadena(string, long) {
    if (typeof string === "string" && long >= 0 && long <= string.length) {
      return string.substring(0, long);
    } else {
      console.error("String o longitud invalida.")
    }
  }

  console.log(recortarCadena("Hola Mundo", 4));
}