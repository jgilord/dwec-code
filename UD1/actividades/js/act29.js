"use strict"
{
  // 29. Programa una función para convertir números de base binaria a decimal y viceversa, pe. miFuncion(100,2) devolverá 4 base 10

  function binToDec(numBin) {
    let res = null;

    if (typeof numBin === "number") {
      res = 0;
      let numSplited = numBin.toString().split("");

      for (let i = 0; i < numSplited.length; i++) {
        res += numSplited[i] * Math.pow(2, numSplited.length - (i+1));
      }
    }    

    return res;
  }

  function decToBin(numDec) {
    let resArray = null;

    if (typeof numDec === "number") {
      resArray = [];

      while (numDec > 0) {
        resArray.unshift(numDec%2);
        numDec = parseInt(numDec / 2);
      }
    }

    return parseInt(resArray.join(""));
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
  console.log(binDec(31, 1))
}