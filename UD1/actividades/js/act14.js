"use strict"
{
  // 14. Programa una función que devuelva el monto final después de aplicar un descuento a una cantidad dada, pe. miFuncion(1000, 20) devolverá 800

  function descuento(num, desc) {
    return num - num*(desc/100);
  }

  console.log(descuento(1000, 20))
}