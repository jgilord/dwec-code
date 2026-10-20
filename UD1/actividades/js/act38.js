"use strict"
{
  // 38. Programa una función que dado un arreglo de números devuelva un objeto con dos arreglos, el primero tendrá los numeros ordenados en forma ascendente y el segundo de forma descendiente, pe. miFuncion([7, 5,7,8,6]) devolverá { asc: [5,6,7,7,8], desc: [8,7,7,6,5] }

  function arrayAscDesc(array) {
    let res = null;

    if (array instanceof Array) {
      res = {asc: [], desc: []};
      res.asc = array.toSorted((a, b) => a - b);
      res.desc = array.toSorted((a, b) => b - a);
    }

    return res;
  }

  console.log(arrayAscDesc([7,5,7,8,6]));
}