"use strict"
{
  // 25. Programa una función que reciba un número y evalúe si es capicúa o no (que se lee igual en un sentido que en otro), pe. miFuncion(2002) devolverá true.

  function isCapicuo(num) {
    let res = false;

    if (typeof num === "number") {
      res = true;
      let numSplited = num.toString().split("").map((e) => parseInt(e));

      console.log(numSplited);

      for (let i = 0; i < parseInt(numSplited.length/2) && res; i++) {
        if (numSplited[i] !== numSplited[numSplited.length-i-1]) {
          res = false;
        }
      }
    }

    return res;
  }

  console.log(isCapicuo(2002));
}