"use strict"
{
  // Prueba de toLowerCase
  let s = "Hoy parece que LLUEVE";
  console.log(s.toLowerCase());
  console.log(s);

  // Objeto de string
  let s2 = new String("lo que sea");
  console.log(s.toUpperCase());

  // Concatenar
  console.log(s.concat(s2));

  // Sacar posicion de la primera ocurrencia y -1 si no la encuentra
  console.log(s.indexOf("e", 10));

  // Sacar letra de x posición
  console.log(s.charAt(0));

  // Sacar posicion de la última ocurrencia y -1 si no la encuentra
  console.log(s.lastIndexOf("E", 15));

  // Remplazar la primera ocurrencia
  console.log(s.replace("L", "LLLLLLLLLLLLLL"));

  // Remplazar todas las ocurrencias
  console.log(s.replaceAll("L", "LLLLLLLLLLLLLL"));

  // Split
  let datos = "Hugo:Mario:Joseda:Jorge";
  console.table(datos.split(":"));

  // Longitud de cadena
  console.log("Longitud de cadena:",datos.length);

  // Recortar cadena
  console.log(s.substring(4));

  // Incluye cadena
  console.log(s.includes("LLUEVE") ? "Si" : "No");

  // Trim borrar espacios y caracteres extra
  let datos2 = new String("    con espacios  ");
  console.log(datos2.trim());
  console.log(datos2.toString());

  // Repetir cadena
  console.log(s.repeat(20000));
}