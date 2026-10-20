"use strict"
{
  // 35. Programa una función que dado un array numérico devuelve otro array con los números elevados al cuadrado, pe. mi_funcion([1, 4, 5]) devolverá [1, 16, 25]

  function arrayAlCuadrado(array) {
    let res = null;

    if (array instanceof Array) {
      res = array.map((e) => Math.pow(parseFloat(e), 2))
    }

    return res;
  }

  console.log(arrayAlCuadrado([1, 4, 5]));
}