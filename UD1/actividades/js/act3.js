"use strict"
{
  // 3. Dada una hora en horas, minutos y segundos, indicar qué hora será pasado un segundo.
  // No acabado

  let h, m, s;

  do {
    h = parseInt(prompt("Introduce las horas (XX:00:00)"))
  } while (isNaN(h) || h < 0 || h > 23);
  
  do {
    m = parseInt(prompt(`Introduce los minutos (${h}:XX:00)`))
  } while (isNaN(m) || m < 0 || m > 59);
  
  do {
    s = parseInt(prompt(`Introduce los segundos (${h}:${m}:XX)`))
  } while (isNaN(s) || s < 0 || s > 59);

  s++;

  if (s > 59) {
    m++;
    s = 0;
  } else {
    s++;
    if (m > 59) {
      h++;
      m = 0;
    } else {
      m++;
      if (h > 23) {
        h = 0;
      } else {
        h++;
      }
    }
  }

  console.log(`Hora resultado: ${h}:${m}:${s}`)
}