"use strict"
{
  // 30. Programa una función para saber la edad de una persona, sabiendo la fecha de nacimiento.
  
  function calcularEdad(fecha) {
    let res = null;

    if (fecha instanceof Date) {
      res = new Date().getFullYear() - fecha.getFullYear();
    } else if (typeof fecha === "string") {
      res = new Date().getFullYear() - new Date(fecha).getFullYear();
    }

    return res;
  }

  console.log(calcularEdad(new Date("2007/03/01")));
  console.log(calcularEdad("2007/03/01"));
}