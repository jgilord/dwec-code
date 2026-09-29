"use strict"
{
  // 13. Programa una función que calcule el factorial de un número (El factorial de un entero positivo n, se define como el producto de todos los números enteros positivos desde 1 hasta n), pe. miFuncion(5) devolverá 120.


  function convertirGrados(num, conversion) {
    let res = "";

    if (conversion === "C") {
      res = `${num+32}°F`;
    } else if (conversion === "F") {
      res = `${num-32}°C`;
    } else {
      console.error("Error al ejecutar la función convertirGrados(), conversión invalida.")
      res = "Error"
    }

    return res;
  }

  console.log(convertirGrados(35, "C"));
}