"use strict"
{
  // 20. Programa una función que repita un texto X veces, pe. miFuncion('Hola Mundo', 3) devolverá Hola Mundo Hola Mundo Hola Mundo.

  function repetirTexto(string, num) {
    let res = "";

    if (typeof string === "string" && num > 0) {
      for (let i = 0; i < num; i++) {
        // Si hay mas de 1 repeticion se le van metiendo espacios entre medio para que salga con el formato correcto
        if (i !== 0) {
          res += " ";
        }
        res += string;
      }
    } else {
      console.error("Cadena o número de repeticiones invalido.")
    }

    return res;
  }

  console.log(repetirTexto("Hola mundo", 3));
}