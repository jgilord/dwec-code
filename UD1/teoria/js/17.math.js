"use strict"
{
  // console.log("------------------ PI -----------------");
  // console.log(Math.PI);

  // console.log("------------------ E ------------------");
  // console.log(Math.E);

  // console.log("---------------- Floor ----------------");
  // let f = -37.8;
  // console.log(Math.floor(f)); // Redondea al mas chico

  // console.log("---------------- Ceil -----------------");
  // let c = 12.8;
  // console.log(Math.ceil(c)); // Redondea al mas alto

  // console.log("---------------- Round ----------------");
  // let r = 12.8;
  // console.log(Math.round(r)); // Redondear

  // console.log("----------------- abs -----------------");
  // let a = -12.8;
  // console.log(Math.abs(a));

  // console.log("----------------- min -----------------");
  // console.log(Math.min(21, 3, 5, 7, 12));

  // console.log("----------------- max -----------------");
  // console.log(Math.max(21, 3, 5, 7, 12));
  
  // console.log("----------------- pow -----------------");
  // console.log(Math.pow(2, 4));
  
  // console.log("----------------- sqrt -----------------");
  // console.log(Math.sqrt(2, 4));

  // console.log("----------------- random -----------------");
  // console.log(Math.random());

  console.log("----------------- random between -----------------");
  console.log(parseInt(Math.random()*10+1)); // Entre 1 y 10

  console.log("----------------- random between -----------------");
  console.log(parseInt(Math.random()*11)); // Entre 0 y 10
  
  // 0 <= x <= 10
  console.log(Math.round(Math.random ()*10));
  // 0 <= x <= 9
  console.log(Math.floor(Math.random ()*10));
  // 1 <= x <= 10
  console.log(Math.ceil(Math.random ()*10));
  // 10 <= x < 100
  console.log(parseInt(10+Math.random ()*(100-10)));
  // 10 <= x <= 100
  console.log(Math.ceil(10+Math.random ()*(100-10)));
  // 14 <= x <= 51
  console.log(Math.ceil(14+Math.random ()*(51-14)));

  function numAleatorioDecimal(a, b) {
    return Math.random() * (b - a) + a;
  }

  function numAleatorioEntre(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }
}