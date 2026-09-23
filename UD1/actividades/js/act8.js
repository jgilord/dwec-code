"use strict"
{
  // 8. Mostrar la tabla de multiplicar de un número introducido por pantalla.
  let num1, num2;

  do {
    num1 = parseInt(prompt("Introduce un número"));
    num2 = parseInt(prompt("Introduce otro número"));
  } while (isNaN(num1) || isNaN(num2));

  for (let i = num1+1; i < num2; i++) {
    if (i % 2 !== 0) {
      console.log(i);
    }
  }
}