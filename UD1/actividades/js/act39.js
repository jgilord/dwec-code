"use strict"
{
  // 39. Programa una función que dado un array de elementos, elimine los duplicados, pe.e miFuncion (“x”,10,”x”,2,”10,10, true,true) devolverá [“x”,10,2,”10”,true]

  function arrayToSet(...array) {
    let res = null;

    if (array instanceof Array) {
      let set = new Set(array);
      res = new Array(...set);
    }

    return res;
  }

  console.log(arrayToSet("x",10,"x",2,"10",10,true,true));
}