"use strict"
{
  let global = 2;
  function funcionDePrueba() {
    let res = 0;

    return res;
  }

  function funcionDePruebaConParametros(param1, param2 = "que", ...param3) {
    console.log(param1);
    console.log(param2);
    console.log(param3);
  }

  // console.log(funcionDePrueba());
  // funcionDePruebaConParametros(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
  
  let funcionConLet = function(param1, param2 = "que", ...param3) {
    console.log(param1);
    console.log(param2);
    console.log(param3);
  }

  // funcionConLet();

  // Funcion anonima
  ;(function(mensaje){
    console.log("Hola desde la f anonima");
    console.log(mensaje)
  })("Buenassss");

  // Funcion de flecha
  const funcionFlecha = () => {
    console.log("hola");
  }

  // funcionFlecha();
}