"use strict"
{
  // 36. Programa una función que dado un array devuelva el número más alto y el más bajo de dicho array, p.e. miFuncion([1,5,34,99,-2]) devolverá [99,-60]

  function arrayMasAltoMasBajo(array) {
    let res = null;

    if (array instanceof Array) {
      let sortedArray = array.toSorted((a, b) => a - b);

      res = [];
      res[0] = sortedArray[0];
      res[1] = sortedArray[sortedArray.length-1];
    }

    return res;
  }

  console.log(arrayMasAltoMasBajo([1,5,34,99,-2]));
}