"use strict"
{
  // Declarar un array
  let myArray = [];
  myArray[0] = 10;
  myArray[1] = 20;
  myArray[2] = "Joseda";

  console.table(myArray);

  let myArray2 = new Array();
  // myArray2[0] = 10;
  myArray2[1] = "20";

  console.table(myArray2);

  console.log("Longitud de myArray2:", myArray2.length);
  console.log("Posición 0 myArray2:", myArray2[0]);

  let myArray3 = ["gamusino", "globo", "up"];

  // Asignar referencia
  let myArray4 = myArray3;

  myArray4[1] = "no";

  console.log("Contenido myArray3:", myArray3)

  // Hacer copia  
  myArray4 = [...myArray3];

  console.log("Contenido myArray4:", myArray4)

  // Array bidimensional
  let myArrayBid1 = new Array();
  myArrayBid1[0] = [1,2,3];
  myArrayBid1[1] = [1,2,3];

  console.table(myArrayBid1);

  let numFilas = 2;
  let numCol = 3;

  let myArrayBid2 = new Array(numFilas);
  for (let i = 0; i < myArrayBid2.length; i++) {
    myArrayBid2[i] = new Array(numCol);    
  }

  console.log(myArrayBid2);

  // Array from para meter x en x posiciones
  let myARrayBid3 = Array.from(Array(numFilas), () => new Array(numCol));

  for (let i = 0; i < myARrayBid3.length; i++) {
    for (let j = 0; j < myARrayBid3[i].length; j++) {
      console.log(`Posición ${i} - ${j}: ${myARrayBid3[i][j]}`)
    }
  }

  // Array fill
  let myArrayBid4 = new Array(numFilas).fill().map(() => new Array(numCol));
  console.table(myArrayBid4);

  // Array map
  let myArrayBid5 = [...Array(numFilas)].map(() => new Array(numCol).fill(0));

  // Array join
  let elems = ["fuego", "aire", "agua"];
  let str = elems.join(" - ");
  console.log(str);

  // Array split
  let strNumbers = "1,2,3,4,5,6,7,8,9,10";
  let arrayNumbers = strNumbers.split(",");

  arrayNumbers = arrayNumbers.map((e) => e = parseInt(e));

  console.log(arrayNumbers);

  // Push y pop
  elems.push("tierra");
  console.log(elems);

  console.log(elems.pop());

  // Shift y unshift
  elems.unshift("viento");
  console.log(elems);
  console.log(elems.shift("viento"));

  // Reverse
  console.log(" ============ REVERSE ============ ")
  console.log(elems);
  elems.reverse();
  console.log(elems);

  // Slice
  console.log(" ============= SLICE ============= ")
  let nombres = ["Rita", "Manuel", "Miguel", "Ana", "Vanessa"]
  let nombresAcortados = nombres.slice(1,3);
  console.log(nombresAcortados);
  let nombresAcortados2 = nombres.slice(1);
  console.log(nombresAcortados2);
  let nombresAcortados3 = nombres.slice(-2);
  console.log(nombresAcortados3);

  // Filter
  console.log(" ============ FILTER ============= ")
  let usuarios = [
    {name: "Juan", age: 34},
    {name: "Manoli", age: 41},
    {name: "Juan Fran", age: 27}
  ]

  console.log(usuarios.filter((e) => e.age > 30));

  // Find, devuelve la primera ocurrencia
  console.log(" ============ FILTER ============= ")
  let re = /M[a-z]*/i;
  console.log(usuarios.find(e => re.test(e.name)));
  console.log(usuarios.find(e => e.name.match(re)));

  // Some, devuelve si encuentra o no algo que cumpla la condición
  console.log(" ============= SOME ============== ")
  console.log(usuarios.some(e => e.age === 27));

  // findIndex, devuelve el indice del primer elemento que cumpla la condición
  // findIndex, devuelve -1 si no encuentra ninguno
  console.log(" =========== findIndex =========== ")
  console.log(usuarios.findIndex(e => e.age === 22));
  
  // concat
  console.log(" ============ concat ============= ")
  const array1 = ["a", "b", "c"];
  const array2 = ["d", "e", "f"];
  console.log(array1.concat(array2));
  console.log([...array1, ...array2]);

  // reduce
  console.log(" ============= reduce ============ ")
  console.log(usuarios.reduce((acum, e) => acum += e.age, 0));

  // reduce
  console.log(" ============ reduce 2 =========== ")
  let edades = [1,2,3,4,5];
  console.log(edades.reduce((acum, e) => acum + e, 0));

  // reduce
  console.log(" ============ reduce 3 =========== ")
  const arrayConNumeros = [[1, 2], [3, 4], [5, 6]];
  console.log(arrayConNumeros.reduce((acum, e) => acum.concat(e), []));
  console.log(arrayConNumeros.reduce((acum, e) => acum + e.reduce((acum, e) => acum + e, 0), 0));

  // includes
  console.log(" ============ includes =========== ")
  const motos = ["yamaha", "ducati", "suzuki"];
  console.log(motos.includes("vespa"));

  // Iterar sobre los elementos del array
  console.log(" ============= ITERAR ============ ")

  let vector = [1, 2, "A", "F", -1, 2.4];
  for (let i = 0; i < vector.length; i++) {
    console.log(vector[i]);
  }

  console.log(" ============ ITERAR 2 =========== ")
  vector.forEach(e => console.log(e));

  // forEach solo itera
  console.log(" ============ ITERAR 3 =========== ")
  vector.forEach((e, i) => console.log(i, "->", e));

  // Map si devuelve
  console.log(" =========== ITERAR MAP ========== ")
  console.log(vector.map((e) => e+1));
  console.log(vector.map((e) => {
    return e%2===0;
  }));

  console.log(usuarios.map(e => {
    e.age *= 2;
    return e;
  }))

  console.log(usuarios.map(e => {
    e.altura = 100;
    return e;
  }))

  // Forof
  console.log(" ============= FOROF ============= ")
  for (let user of usuarios) {
    console.log(user);
  }
}