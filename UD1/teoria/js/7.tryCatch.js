"use strict"
{
  // try {
  //   console.log("En el Try se agrega el código a evaluar"); //se ejecuta
  //   // noExiste; //Lanza un error
  //   console.log("Segundo mensaje en el try"); //no se ejecuta porque salta un error en la línea anterior
  //   let tuEdad = prompt("Introduce tu edad");
    
  //   if (tuEdad < 18) {
  //     throw new Error("Eres menor de edad")
  //   }

  // } catch (error) {
  //   console.warn("Catch, captura cualquier error surgido o lanzado en el try"); //se ejecuta
  //   console.error(error); //Se ejecuta
  // } finally {
  //   console.log("El bloque finally se ejecutará siempre al final de unbloque try-catch"); //se ejecuta siempre
  // }

  // try {
  //   // Prueba de primera petada
  //   let a=5, b=0;
  //   let c = a / b;
  //   console.log("El resultado es", c);

  //   // Prueba de segunda petada
  //   const array = [1, 2, {"nombre": "jose", "edad": 7}, 4, 5];
  //   array[8] = 6;
  //   console.log(array[2].edad);
  // } catch (e) {
  //   console.error(e);
  // }

  try {
    let numero = prompt("Introduce un numero", "hola");
    if (isNaN(numero)) {
      throw new Error("Lo introducido no es un numero");
    }
  } catch(e) {
    console.error(e);
  }
}