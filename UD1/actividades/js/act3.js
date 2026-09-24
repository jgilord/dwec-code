"use strict"
{
  // 3. Dada una hora en horas, minutos y segundos, indicar qué hora será pasado un segundo.
  
  let h, m, s;

  do {
    h = parseInt(prompt(`Introduce las horas (${formatHour(undefined, 0, 0)})`))
  } while (isNaN(h) || h < 0 || h > 23);
  
  do {
    m = parseInt(prompt(`Introduce los minutos (${formatHour(h, undefined, 0)})`))
  } while (isNaN(m) || m < 0 || m > 59);
  
  do {
    s = parseInt(prompt(`Introduce los segundos (${formatHour(h, m, undefined)})`))
  } while (isNaN(s) || s < 0 || s > 59);

  s++;

  if (s > 59) {
    s = 0;
    m++;
    if (m > 59) {
      m = 0;
      h++;
      if (h > 23) {
        h = 0;
      }
    }
  }

  console.log(`Hora resultado: ${formatHour(h, m, s)}`);

  function formatHour(h, m, s) {
    let res;

    if (h === undefined) {
      res = "XX:";
    } else if (h < 10) {
      res = `0${h}:`;
    } else {
      res = `${h}:`;
    }

    if (m === undefined) {
      res += "XX:";
    } else if (m < 10) {
      res += `0${m}:`;
    } else {
      res += `${m}:`;
    }

    if (s === undefined) {
      res += "XX";
    } else if (s < 10) {
      res += `0${s}`;
    } else {
      res += `${s}`;
    }

    return res;
  }
}