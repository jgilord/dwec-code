"use strict"
{
  // 12. Programa una función para convertir grados Celsius a Fahrenheit y viceversa, pe. miFuncion(0,"C") devolverá 32°F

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