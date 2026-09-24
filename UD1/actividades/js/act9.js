"use strict"
{
  // 9. Realizar una pequeña calculadora, donde el programa solicite dos números y una operación aritmética simple (+,-,*,/). El programa debe validar que los datos introducidos por el usuario son correctos. Si no lo son, solicitarlos de nuevo, si lo son, mostrar el resultado.
  let num1, num2, oper;

  do {
    num1 = parseInt(prompt("Introduce un número"));
  } while (isNaN(num1))
  
  do {
    num2 = parseInt(prompt("Introduce otro número"));
  } while (isNaN(num2))

  do {
    oper = prompt("Introduce una operación aritmética simple (+, -, *, /)");
  } while (!(oper === "+" || oper === "-" || oper === "*" || oper === "/"))

  let res;

  switch (oper) {
    case "+":
      res = num1+num2;
    break;

    case "-":
      res = num1-num2;
    break;

    case "*":
      res = num1*num2;
    break;

    case "/":
      res = num1/num2;
    break;
  }

  console.log("Resultado:", res);

}