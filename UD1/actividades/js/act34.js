"use strict"
{
  // 34. Programa una función que valide que un texto sea un email válido, p.e. miFuncion (“javier.ferrer@iesmartinezm.es”) devolverá verdadero. NOTA: caracteres, números, puntos guión alto y bajo+@+caracteres, números+.+al menos dos caracteres.

  function emailValido(string) {
    let res = false;

    if (typeof string === "string" && /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(string)) {
      res = true;
    }

    return res;
  }

  console.log(emailValido("javier.ferrer@iesmartinezm.es"));
}