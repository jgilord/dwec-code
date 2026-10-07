"use strict"
{
  console.log("\n---------- CONSTRUCTORS ----------");
  let fecha = new Date();
  console.log(fecha);

  let fecha2 = new Date("2007/03/01 12:00:00");
  console.log(fecha2);

  let fecha3 = new Date(2007,2,1,12,0,0);
  console.log(fecha3); // Enero = 0

  let fecha4 = new Date(2007,2,1);
  console.log(fecha4);

  let fecha5 = new Date("2007/03/01 12:00:00.50");
  console.log(fecha5);

  console.log("\n---------- GETERS ----------");
  console.log("fecha5.getDay()", fecha5.getDay()); // Domingo = 0
  console.log("fecha5.getDate()", fecha5.getDate()); // Dia del mes
  console.log("fecha5.getMonth()", fecha5.getMonth());
  console.log("fecha5.getFullYear()", fecha5.getFullYear());
  console.log("fecha5.getYear()", fecha5.getYear()); // Rarillo (Mejor no usar)
  console.log("fecha5.getHours()", fecha5.getHours());
  console.log("fecha5.getMinutes()", fecha5.getMinutes());
  console.log("fecha5.getSeconds()", fecha5.getSeconds());
  console.log("fecha5.getMilliseconds()", fecha5.getMilliseconds());
  console.log("fecha5.getTime()", fecha5.getTime());

  fecha5.setMonth(8);
  fecha5.setDate(12);
  fecha5.setFullYear(2026);
  fecha5.setHours(18);
  fecha5.setMinutes(32);
  fecha5.setSeconds(12);

  console.log("\n---------- CAMBIAR FECHA ----------");
  console.log(fecha5);

  console.log("\n---------- toDateString ----------");
  console.log(fecha5.toDateString());

  console.log("\n---------- toLocaleDateString ----------");
  console.log(fecha5.toLocaleDateString());

  console.log("\n---------- toGMTString ----------");
  console.log(fecha5.toGMTString());

  console.log("\n---------- toUTCString ----------");
  console.log(fecha5.toUTCString());
}