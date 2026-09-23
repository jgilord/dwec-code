"use strict"
{
  // 7. Mostrar todos los números divisores de un número introducido por el usuario.
  let num;

  do {
    num = parseInt(prompt("Introduce un número"));
  } while (isNaN(num));

  for (let i = 0; i <= num; i++) {
    if (num % i === 0) {
      console.log(i);
    }
  }
}