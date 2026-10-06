"use strict"
{
  // 26. Comprueba que una cadena empieza con las letras “m” o “d” y además termina con las letras “a” o “o”. Realiza el ejercicio con funciones de cadena y con expresiones regulares.
  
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