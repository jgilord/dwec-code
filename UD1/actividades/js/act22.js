"use strict"
{
  // 22. Programa una función para contar el número de veces que se repite una palabra en un texto largo, pe. miFuncion("hola mundo adios mundo", "mundo") devolverá 2.

  function countMatches(string, match) {
    let res = -1;

    if (typeof string === "string") {
      res = 0;

      string.split(" ").map((e) => {
        if (e === match) {
          res++;
        }
      });
    }

    return res;
  }

  console.log(countMatches("hola mundo adios mundo", "mundo"));
}