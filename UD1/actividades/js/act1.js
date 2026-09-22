"use strict"
{
  // 1. Dados dos números indicar cuál es mayor, menor o si son iguales.

  function menorMayorIgual(num1, num2) {
    let res = null;

    if (!(isNaN(num1) && isNaN(num2)) && (num1 && num2)) {
      if (num1 > num2) {
        res = "El número 1 es mayor que el número 2"
      } else if (num2 > num1) {
        res = "El número 2 es mayor que el número 1"
      } else {
        res = "Los números son iguales"
      }
    } else {
      throw new Error("No se han introducido 2 números.")
    }

    return res;
  }

  try {
    let num1 = parseInt(prompt("Introduce el número 1:"))
    let num2 = parseInt(prompt("Introduce el número 2:"))
    console.log(menorMayorIgual(num1, num2));
  } catch (e) {
    console.error(e)
  }
}