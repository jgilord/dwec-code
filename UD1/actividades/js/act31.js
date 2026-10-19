"use strict"
{
  // 31. Programa una función que dada una fecha válida determine cuantos años han pasado hasta el día de hoy, pe. miFuncion(new Date(1984,4,23)) o miFuncion (“01/12/2010”) 
  
  function aniosHastaHoy(fecha) {
    let res = null;

    if (fecha instanceof Date) {
      res = new Date().getFullYear() - fecha.getFullYear();
    }

    return res;
  }

  console.log(aniosHastaHoy(new Date(1984,4,23)));
}