"use strict"
{
  // 23. Programa una función que valide si una palabra o frase dada, es un palíndromo (que se lee igual en un sentido que en otro), pe. mifuncion("Salas") devolverá true.

  function isPalindromo(string) {
    let res = false;

    if (typeof string === "string") {
      res = true;

      for (let i = 0; i < parseInt(string.length/2) && res; i++) {
        if (string.charAt(i).toLocaleLowerCase() !== string.charAt(string.length-i-1).toLocaleLowerCase()) {
          res = false;
        }
      }
    }

    return res;
  }

  console.log(isPalindromo("Salas"));
}