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
  // Tabulacion = '\t'
  // Retorno de carro = '\r'
  // Salto de linea = '\n'
  // Espacio, Tabulacion, Retorno de carro, Salto de linea = '[ \t\r\n]' | '\s'
  // No Espacio, No Tabulacion, No Retorno de carro, No Salto de linea = '[^ \t\r\n]' | '\S'
  // Espacios o simbolos de puntuación o al principio o al final = '\b' 
  // Ni Espacios ni simbolos de puntuación ni al principio ni al final = '\B' 
  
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

  // Trampita
  const regex9 = /^[^aeiou]/i;
  console.log(regex9.test("OB") ? "Si" : "No");

  // Trampita
  const regex10 = /[^aeiou]|.$/i;
  console.log(regex10.test("AB") ? "Si" : "No");

  // Trampita
  const regex11 = /[^ca|ma]/i;
  console.log(regex11.test("hola") ? "Si" : "No");

  // Trampita
  const regex12 = /^[a-zA-Z0-9]$/;
  console.log(regex12.test("añ8") ? "Si" : "No");

  // Espacio o simbolo de puntuacion
  const regex13 = /fo\b/;
  console.log(regex13.test("Esto es un párrafo") ? "Si" : "No");
}