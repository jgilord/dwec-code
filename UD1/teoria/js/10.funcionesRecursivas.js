"use strict"
{
  function cuantaAtras1(num) {
    if (num >= 0) {
      console.log(num);
      cuantaAtras1(--num);
    }
  }

  // cuantaAtras1(10);

  let cuantaAtras2 = function(num) {
    if (num >= 0) {
      console.log(num);
      cuantaAtras2(--num);
    }
  }

  // cuantaAtras2(10);

  let cuantaAtras3 = (num) => {
    if (num >= 0) {
      console.log(num);
      cuantaAtras3(--num);
    }
  }

  // cuantaAtras3(10);

  let sumaRecursiva = (num) => {
    if (num >= 0) {
      return (num + --num) + cuantaAtras3(num);
    }
  }

  // console.log(sumaRecursiva(20));

  let recursivaPar = (num) => {
    if (num >= 0) {
      if (num % 2 === 0) {
        console.log(`${num} es par.`)
      } else {
        console.log(`${num} es impar.`)
      }
      recursivaPar(--num);
    }
  }

  // recursivaPar(10);

  let parImparReturn = (num) => {
    let res;

    if (num === 0) {
      res = "ES PAR";
    } else if (num === 1) {
      res = "ES IMPAR";
    } else {
      res = parImparReturn(num-2);
    }

    return res;
  }

  console.log(parImparReturn(10));
}