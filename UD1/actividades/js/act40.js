"use strict"
{
  // 40. Programa una función para devolver la edad de una persona dada su fecha de nacimiento en este formato dd/mm/aaa.
  
  function calcularEdad(fecha) {
    let res = null;
    let fechaEnDate = new Date(fecha);

    if (typeof fecha === "string" && !isNaN(fechaEnDate.getTime())) {
      res = new Date().getFullYear() - fechaEnDate.getFullYear();
    }

    return res;
  }

  console.log(calcularEdad("01/03/2007"));
}