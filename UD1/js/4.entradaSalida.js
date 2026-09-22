"use strict"
{
  console.time("tiempoEjecucion");
  let a = [["hola", "que", "tal"], ["hola", "que", "tal"]];
  console.log("hola");
  console.table(a);
  console.timeEnd("tiempoEjecucion");
  
  // alert("Hola");

  // let res = confirm("¿Quieres cancelar tu sub?")
  // console.log(res);

  let res = prompt("Como te llamas?")
  console.log(res);
  console.log(typeof res);

  res = parseInt(res);

  if (!isNaN(res)) {
    console.log(res);
  }
  
}