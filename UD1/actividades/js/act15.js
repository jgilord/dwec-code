"use strict"
{
  // 15. Indica si un NIF es válido o no.

  function validarNIF(nif) {
    let res = false;

    // Esto lo he buscado, se supone que el modulo de la parte numerica del nif entre 23 se debe revisar si es una letra o otra para verificar la validez.
    let tablaOficial = [
      "T", "R", "W", "A", "G", "M", "Y", "F",
      "P", "D", "X", "B", "N", "J", "Z", "S",
      "Q", "V", "H", "L", "C", "K", "E"
    ]
    
    if (typeof nif === "string") {
      // Aqui primero miro el formato que sea correcto
      if (/[0-9]{8}[A-Z]/.test(nif)) {
        // Aqui reviso que la letra del final sea la misma que la que tiene ese indice (de nuevo, el módulo de dividir la parte num entre 23) en la tabla de letras oficial
        if (nif.substring(8) === tablaOficial[parseInt(nif)%23]) {
          res = true
        } else {
          console.error("NIF invalido.");
        }
      } else {
        console.error("Formato de NIF invalido.");
      }
    } else {
      console.error("No se ha introducido una String en la función.");
    }


    return res;
  }

  console.log(validarNIF("12345678Z"))
}