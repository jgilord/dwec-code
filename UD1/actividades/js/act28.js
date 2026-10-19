"use strict"
{
  // 28. En un vector de cadenas, indicar:
    // a. La cadena más corta.
    // b. La cadena más larga.
    // c. La cadena con más letras 'a'.
    // d. Cuántas cadenas hay que tengan la 'b' y cuáles son.

  let cadenas = ["sol", "mariposa", "bicicleta", "abracadabra", "tren", "árbol", "subterráneo", "a"];

  function ocString(string, oc) {
    let res = 0;

    if (typeof string === "string" && typeof oc === "string") {
      let cadenaSplited = string.split("");
      res = cadenaSplited.reduce((ac, str) => ac + (str === oc ? 1 : 0), 0)
    }

    return res;
  }

  console.log("\n-------- CADENAS --------");
  console.log(cadenas);

  console.log("\n----------- A -----------");
  console.log(cadenas.toSorted((a, b) => a.length - b.length)[0]);

  console.log("\n----------- B -----------");
  console.log(cadenas.toSorted((a, b) => b.length - a.length)[0]);

  console.log("\n----------- C -----------");
  // Convierto el array con las cadenas en un array con un objeto con la cadena
  // y el num de ocurrencias de x cadena en ella
  let cadenasConOcur = cadenas.map((str) => {
    return {str: str, oc: ocString(str, "a")}
  })

  // Ordeno todas de mayor a menor
  let cadenasMasA = cadenasConOcur.sort((a, b) => b.oc - a.oc);

  // Imprimo solo la cadena de 
  console.log(cadenasMasA[0].str);

  console.log("\n----------- D -----------");
  let cadenasConB = cadenas.filter((str) => ocString(str, "b") > 0);
  console.log(cadenasConB.length, cadenasConB);
}