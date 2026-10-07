"use strict"
{
  // 29. Programa una función para convertir números de base binaria a decimal y viceversa, pe. miFuncion(100,2) devolverá 4 base 10

  function binToDec(numBin) {
    let res = null;



    return res;
  }

  function decToBin(numDec) {
    let res = null;

    

    return res;
  }

  function binDec(num, op) {
    let res = null;

    if (op === 1) {
      res = decToBin(num);
    } else if (op === 2) {
      res = binToDec(num);
    }

    return res;
  }

  console.log(binDec(100, 2))
}