"use strict"
{
  setTimeout(() => {
    console.log("Hola");
    // setInterval(() => {
    //   console.log("Hola");
    // }, 2000);
  }, 2000);

  // Las funciones hay que pasarlas como callback
  setTimeout(() => f(), 4000)

  function f(a) {
    console.log("timeout f")
  }

  let code = setInterval(() => f2(), 1000);
  
  setTimeout(() => clearInterval(code), 10000);

  function f2() {
    console.log("funcion f2")
  }
}