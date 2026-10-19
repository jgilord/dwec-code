"use strict"
{
  // 31.  Programa una función que valide que un texto sea un nombre válido, p.e. miFuncion (“Javier Ferrer”) devolverá verdadero. NOTA: No puede haber números ni caracteres especiales como ¡ o ¿

  function nombreValido(string) {
    let res = false;

    if (typeof string === "string" && /^[A-Z ]*/.test(string)) {
      res = true;
    }

    return res;
  }

  console.log(nombreValido("Hola Mundo"));
}