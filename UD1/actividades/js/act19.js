"use strict"
{
  // 19. Programa una función que dada una String te devuelva un Array de textos separados por cierto carácter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']

  function separarCadena(string, sep) {
    if (typeof string === "string" && typeof sep === "string") {
      return string.split(sep)
    } else {
      console.error("Cadena o separador invalido.")
    }
  }

  console.log(separarCadena("hola que tal", " "));
}