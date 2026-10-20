"use strict"
{
  // Defino las opciones válidas y lo que son, así despues si las quiero imprimir puedo acceder a cual es con su índice
  // Me sirva mas que nada para el resumen de cada jugada
  let opciones = []
  opciones["R"] = "Piedra";
  opciones["P"] = "Papel";
  opciones["S"] = "Tijeras";

  // Función flecha para el criterio de evaluación
  const nombreValido = (string) => {
    // Solo letras (y espacios) y la primera si o si mayúscula
    const regex = /^[A-Z][A-Za-z ]+$/;
    return regex.test(string);
  }

  function eleccionJugada(numJugada, nombreP) {
    let eleccion = "";
    while (!["R", "P", "S"].includes(eleccion)) {
      eleccion = prompt(`Ronda ${numJugada} - Elección de ${nombreP}: (R|P|S)`);
    }

    return eleccion;
  }

  let nombreP1 = "";
  while (!nombreValido(nombreP1)) {
    nombreP1 = prompt("Introduce el nombre del jugador 1:");
  }

  let nombreP2 = "";
  while (!nombreValido(nombreP2)) {
    nombreP2 = prompt("Introduce el nombre del jugador 2:");
  }

  let numJugadas = 0;
  let puntuacionP1 = 0;
  let puntuacionP2 = 0;
  let empates = 0;
  while (puntuacionP1 < 3 && puntuacionP2 < 3) {
    numJugadas++;

    // Esto simplemente para ver en el resumen quien ganó esta jugada concreta
    let puntuacionP1Original = puntuacionP1;

    let jugadaP1 = eleccionJugada(numJugadas, nombreP1);
    let jugadaP2 = eleccionJugada(numJugadas, nombreP2);

    if (jugadaP1 === jugadaP2) {
      empates++;
    } else if (jugadaP1 === "R") {
      if (jugadaP2 === "S") {
        puntuacionP1++;
      } else {
        puntuacionP2++;
      }
    } else if (jugadaP1 === "P") {
      if (jugadaP2 === "R") {
        puntuacionP1++;
      } else {
        puntuacionP2++;
      }
    } else {
      if (jugadaP2 === "P") {
        puntuacionP1++;
      } else {
        puntuacionP2++;
      }
    }

    alert(`
    · Número de jugadas hasta el momento: ${numJugadas}
    · Elección de ${nombreP1}: ${opciones[jugadaP1]} (${jugadaP1})
    · Elección de ${nombreP2}: ${opciones[jugadaP2]} (${jugadaP2})
    · Resultado de la jugada: ${jugadaP1 === jugadaP2 ? "Empate" : (puntuacionP1Original !== puntuacionP1 ? `Gano ${nombreP1}` : `Gano ${nombreP2}`)}
    · Puntuación actual: ${nombreP1} [${puntuacionP1}] - [${puntuacionP2}] ${nombreP2}
    `)
  }

  // Resumen final
  alert(`
  ===== PARTIDA FINALIZADA =====
  · Número de jugadas totales: ${numJugadas}
  · Número de jugadas ganadas por ${nombreP1}: ${puntuacionP1}
  · Número de jugadas ganadas por ${nombreP2}: ${puntuacionP2}
  · Número de jugadas acabadas en empate: ${empates}
  · Ganador: ${puntuacionP1 > puntuacionP2 ? nombreP1 : nombreP2}
  `)

}