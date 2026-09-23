"use strict"
{
  // 9. Realizar una pequeña calculadora, donde el programa solicite dos números y una operación aritmética simple (+,-,*,/). El programa debe validar que los datos introducidos por el usuario son correctos. Si no lo son, solicitarlos de nuevo, si lo son, mostrar el resultado.
  let num1, num2;

  do {
    num1 = parseInt(prompt("Introduce un número"));
    num2 = parseInt(prompt("Introduce otro número"));
  } while (isNaN(num1) || isNaN(num2));

  

}