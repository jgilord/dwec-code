"use strict"
{
  // Cualquier caracter = '.'
  // No distinguir mayus y minus = 'i' al final
  // Encontrar cadena al principio = '^'
  // Encontrar cadena al final = '$'
  // Multilínea = 'm'
  // Busca caracteres ilegales (Invertir condición) = '\'
  // Espacio = '\s'
  // Cualquira de los caracteres del interior = '[]'
  // No existen los caracteres del interior = '[^]'
  // Lo que esta a la izquierda o lo que esta a la derecha = '|'
  // Del 0 al 9 o del a a b = '[0-9]' | '\d'
  // Del 0 al 9 o del a a b = '[^0-9]' | '\D'
  // Del 0 al 9 o del a a b = '[A-Z]'
  // Caracter alfanumérico = '[a-zA-Z0-9]' | \w
  // Caracter no alfanumérico = '[^a-zA-Z0-9]' | \W
  // Tabulacion = '\t'
  // Retorno de carro = '\r'
  // Salto de linea = '\n'
  // Espacio, Tabulacion, Retorno de carro, Salto de linea = '[ \t\r\n]' | '\s'
  // No Espacio, No Tabulacion, No Retorno de carro, No Salto de linea = '[^ \t\r\n]' | '\S'
  // Espacios o simbolos de puntuación o al principio o al final = '\b' 
  // Ni Espacios ni simbolos de puntuación ni al principio ni al final = '\B' 
  // 0 o mas ocurrencias = '*'
  // 1 o mas ocurrencias = '+'
  // El caracter que lo precede puede aparecer o no = '?'
  // Se repite n veces = '{n}'
  // Se repite n o más veces = '{n,}'
  // se repite entre n y m veces = '{n,m}'
  // const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // const extractNumbersRegex = /\d+(?:\.\d+)?/g;
  // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$])[A-Za-z\d@#$]{8,}$/;
  // const cleanTextRegex = /[^a-zA-Z]/g;
  // const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  
  const regex1 = /.a.o/;
  console.log(regex1.test("Gato") ? "Si" : "No");

  const regex2 = new RegExp(".a.o", "i");
  const regex3 = new RegExp(/.a.o/, "i");

  console.log(regex2.test("GATO") ? "Si" : "No");
  console.log(regex3.test("Pato") ? "Si" : "No");
  console.log(regex3.test("Perro") ? "Si" : "No");

  const regex4 = new RegExp("^fútbol");
  console.log(regex4.test("No me gusta el fútbol") ? "Si" : "No");
  console.log(regex4.test("fútbol sala") ? "Si" : "No");
  console.log(regex4.test("sevilla\nfútbol club") ? "Si" : "No");

  const regex5 = new RegExp("^fútbol", "m");
  console.log(regex5.test("sevilla\nfútbol club") ? "Si" : "No");

  // Ver si la cadena está empty 
  const regex6 = /./;
  console.log(regex6.test("") ? "Si" : "No");

  // 
  const regex7 = /foo/y;
  console.log(regex7.lastIndex);
  console.log(regex7.test("table footballfootbolin") ? "Si" : "No");

  // '\' Busca caracteres ilegales
  const regex8 = /\.a.o/i;
  console.log(regex8.test(".ATO") ? "Si" : "No");
  console.log(/\.a.o/i.test(".ATO") ? "Si" : "No");

  // Trampita
  console.log(/A./.test("A.") ? "Si" : "No");

  // Ejemplo 9
  const regex9 = /^[^aeiou]/i;
  console.log(regex9.test("OB") ? "Si" : "No");

  // Ejemplo 10
  const regex10 = /[^aeiou]|.$/i;
  console.log(regex10.test("AB") ? "Si" : "No");

  // Ejemplo 11
  const regex11 = /[^ca|ma]/i;
  console.log(regex11.test("hola") ? "Si" : "No");

  // Ejemplo 12
  const regex12 = /^[a-zA-Z0-9]$/;
  console.log(regex12.test("añ8") ? "Si" : "No");

  // Espacio o simbolo de puntuacion
  const regex13 = /fo\b/;
  console.log(regex13.test("Esto es un párrafo") ? "Si" : "No");

  // Prueba de 0 o más
  const regex14 = /a*/;
  console.log(regex14.test("") ? "Si" : "No");
  console.log(regex14.test("a") ? "Si" : "No");
  console.log(regex14.test("aa") ? "Si" : "No");
  console.log(regex14.test("aba") ? "Si" : "No");
  console.log(regex14.test("bbb") ? "Si" : "No");
  
  // Prueba de 1 o más
  const regex15 = /a+/;
  console.log(regex15.test("") ? "Si" : "No");
  console.log(regex15.test("a") ? "Si" : "No");
  console.log(regex15.test("aa") ? "Si" : "No");
  console.log(regex15.test("aba") ? "Si" : "No");
  console.log(regex15.test("bbb") ? "Si" : "No");

  // Prueba de 1 o más
  const regex16 = /disparos?/;
  console.log(regex16.test("escuché disparos en la habitación") ? "Si" : "No");
  console.log(regex16.test("escuché disparo al aire") ? "Si" : "No");

  // Prueba de n veces
  const regex17 = /[0-9]{2}/;
  console.log(regex17.test("42") ? "Si" : "No");
  console.log(regex17.test("88") ? "Si" : "No");
  console.log(regex17.test("1") ? "Si" : "No");
  console.log(regex17.test("125") ? "Si" : "No");

  // Prueba de n veces
  const regex18 = /^[0-9]{2}$/;
  console.log(regex18.test("4") ? "Si" : "No");
  console.log(regex18.test("55") ? "Si" : "No");
  console.log(regex18.test("125") ? "Si" : "No");
  
  // Prueba de n o más veces
  const regex19 = /^[0-9]{3,}$/;
  console.log(regex19.test("33") ? "Si" : "No");
  console.log(regex19.test("345") ? "Si" : "No");
  console.log(regex19.test("3450") ? "Si" : "No");

  // Prueba de n o más veces
  const regex20 = /^[0-9]{2,5}$/;
  console.log(regex20.test("2") ? "Si" : "No");
  console.log(regex20.test("444") ? "Si" : "No");
  console.log(regex20.test("543213") ? "Si" : "No");

  // Prueba de no digito \D
  const regex21 = /^\D{2}$/;
  console.log(regex21.test("7a9") ? "Si" : "No");
  
  // Prueba de caracter
  const regex22 = /\w{3}/;
  console.log(regex22.test("aB7") ? "Si" : "No");

  // Prueba rara
  const regex23 = /\b[a-z]{3}\b/i;
  console.log(regex23.test("la ola del mar es azul y tenía mas sal que el salero") ? "Si" : "No");
  
  // Prueba rara
  const regex24 = /\b[a-z]{3}\b/g;
  console.log(regex24.test("la ola del mar es azul y tenía mas sal que el salero") ? "Si" : "No");

  // match de ocurrencias
  const regex25 = /\b[a-z]{3}\b/g;
  let matchesArray = "la ola del mar es azul y tenía mas sal que el salero".match(regex25);
  console.table(matchesArray);
}