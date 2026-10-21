"use strict"
{
  // 26. Comprueba que una cadena empieza con las letras “m” o “d” y además termina con las letras “a” o “o”. Realiza el ejercicio con funciones de cadena y con expresiones regulares.
  
  function comprobarER(string) {
    const regex = /^[md].*[ao]$/i
    return regex.test(string)
  }

  function comprobarCadena(string) {
    let res = false;

    if (
      typeof string === "string"
      && (string.startsWith("m") || string.startsWith("d"))
      && (string.endsWith("a") || string.endsWith("o"))
    ) {
      res = true;
    }

    return res;
  }

  console.log(comprobarCadena("md555ao"));
  console.log(comprobarER("md555ao"));
}