"use strict"
{
  // 16. Crea una función para dibujar un patrón de diente de sierra inverso en un cuadro de texto.
  // Con un carácter y un número que indique el mayor número de caracteres en la base (inversa)
  // del patrón.
  // Ejemplo 1. Datos de entrada: 'A' y 5
  // AAAAA
  // AAAA
  // AAA
  // AA
  // A

  function patronInverso(char, num) {
    for (let i = num; i > 0; i--) {
      let res = "";

      for (let j = 0; j < i; j++) {
        res += char;
      }

      console.log(res);      
    }
  }

  patronInverso("A", 5)
}