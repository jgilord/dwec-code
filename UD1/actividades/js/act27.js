"use strict"
{
  // 27. En un vector de números, indicar:
  //   a. El número de elementos del vector.
  //   b. Cuántos son pares y cuántos impares y cuáles son.
  //   c. La suma de todos los números negativos.
  //   d. El producto de todos los números positivos.
  //   e. Cuántos son primos y cuáles son.
  //   f. Los números que ocupan las posiciones pares del vector.
  //   g. El número mayor.
  //   h. El número menor.
  //   i. La media de todos los números, los números que están por encima y los que están por
  //   debajo.
  //   j. El vector ordenado de mayor a menos y viceversa.
  //   k. Buscar un valor introducido por el usuario e indicar si existe o no.

  function esPrimo(num) {
    let esPrimo = true;

    if (num > 1) {
      for (let i = 2; i < num && esPrimo; i++) {
        if (num % i === 0) {
          esPrimo = false
        }
      }
    } else {
      esPrimo = false;
    }

    return esPrimo;
  }

  console.log("-------- NÚMEROS --------");
  let nums = [42, -23, 54, 76, -12, 65, -87, 1, 2, 6, 7]
  console.log(nums)

  console.log("\n----------- A -----------");
  console.log(nums.length)

  console.log("\n----------- B -----------");
  console.log(
    "Par:",
    nums.filter(e => e%2 === 0).length,
    nums.filter(e => e%2 === 0),
    " Impar:",
    nums.filter(e => e%2 !== 0).length,
    nums.filter(e => e%2 !== 0)
  );

  console.log("\n----------- C -----------");
  console.log(nums.reduce((ac, e) => ac + (e<0 ? e : 0),0));

  console.log("\n----------- D -----------");
  console.log(nums.reduce((ac, e) => ac * (e>0 ? e : 1),1));

  console.log("\n----------- E -----------");
  console.log(
    nums.filter(e => esPrimo(e)).length,
    nums.filter(e => esPrimo(e))
  );

  console.log("\n----------- F -----------");
  let res = []
  for (let i = 0; i < nums.length; i++) {
    if (i%2 === 0) {
      res.push(nums[i]);
    }
  }
  console.log(res);

  console.log("\n----------- G -----------");
  console.log(nums.sort((a, b) => b-a)[0]);

  console.log("\n----------- H -----------");
  console.log(nums.sort((a, b) => a-b)[0]);

  console.log("\n----------- I -----------");
  let media = nums.reduce((ac, e) => ac+e, 0)/nums.length;
  console.log(
    media,
    nums.filter((e) => e>media),
    nums.filter((e) => e<media)
  )

  console.log("\n----------- J -----------");
  console.log(
    nums.sort((a, b) => b-a),
    nums.sort((a, b) => a-b)
  );

  console.log("\n----------- K -----------");
  let numBuscar = parseFloat(prompt("Introduce un número:"));
  console.log(nums.some(e => e === numBuscar));
}