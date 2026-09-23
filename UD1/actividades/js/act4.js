"use strict"
{
  // 4. Utilizando un bucle, mostrar la suma, el producto y la media de los números introducidos hasta introducir un número negativo y entonces mostrar el resultado.

  let num = 0;
  let suma = 0;
  let prod = 1;
  let numRes = 0;

  while (num >= 0) {
    do {
      num = parseInt(prompt("Introduce un número (negativo para finalizar)"));
    } while (isNaN(num));

    if (num >= 0) {
      numRes++;
      suma += num;
      prod *= num;

      console.log(`=== Resultado n${numRes} ===`);
      console.log(`Suma: ${suma}`);
      console.log(`Producto: ${prod}`);
      console.log(`Media: ${suma/numRes}`);
      console.log();
    }
  }
}