"use strict"
{
  // Usamos para variables
  let a = "hola";

  // var no lo usamos
  var b = "adios";

  // Cuidado con los ambitos
  function saludar() {
    console.log(a)
    console.log(b)
  }

  // Constantes
  const g = 10;
  
  saludar();
}