"use strict"
{
  // 33.  Programa una función que valide que un texto sea un nombre válido, p.e. miFuncion (“Javier Ferrer”) devolverá verdadero. NOTA: No puede haber números ni caracteres especiales como ¡ o ¿

  function nombreValido(string) {
    let res = false;

    if (typeof string === "string" && /^[A-Z][A-Za-z ]+$/.test(string)) {
      res = true;
    }

    return res;
  }

  console.log(nombreValido("Hola Mundo"));
}