"use strict"
{
  // 32. Programa una función que dada una cadena de texto cuente el número de vocales y consonantes, pe. miFuncion("Hola Mundo") devuelva Vocales: 4, Consonantes: 5

  function vocalesYConsonantes(string) {
    let res = {vocales: 0, consonantes: 0};

    if (typeof string === "string") {
      res.vocales = string.split("").reduce((ac, char) => ac + (/[aeiouáéíóúäëïöü]/i.test(char) ? 1 : 0), 0);
      res.consonantes = string.split("").reduce((ac, char) => ac + (/[qwrtypsdfghjklñzxcvbnm]/i.test(char) ? 1 : 0), 0);
    }

    return res;
  }

  console.log(vocalesYConsonantes("Hola Mundo"));
}