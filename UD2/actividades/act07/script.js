"use strict"
{
  const letrasTildes = [
    {letra: "á", remp: "a"},
    {letra: "é", remp: "e"},
    {letra: "í", remp: "i"},
    {letra: "ó", remp: "o"},
    {letra: "ú", remp: "u"},
  ]

  const indiceValidoDNI = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E'];

  let parrafo = document.createElement("p");
  parrafo.textContent = "Pulsa una tecla para filtrar DNIs";
  
  let select = document.createElement("select");
  let optDefault = document.createElement("option");
  optDefault.textContent = "Selecciona una opción";
  optDefault.disabled = true;
  optDefault.selected = true;

  select.append(optDefault);

  document.body.append(parrafo, select);

  document.body.addEventListener("keypress", (e) => {
    let letra = e.key.toLowerCase();

    // Quito las tildes por si acaso
    letrasTildes.forEach((e) => {
      letra = letra.replace(e.letra, e.remp);
    })
    letra = letra.toUpperCase();

    // Vacio el select y dejo solo la opción default
    select.innerHTML = "";
    select.append(optDefault);

    // Miro si es valida o no la tecla para no hacer la lógica si no va a dar nada
    if (indiceValidoDNI.indexOf(letra) !== -1) {
      let optValidas = 0;

      // Bucle con todos los DNIs posibles, si es valido en el if se cuenta la opción valida y se mete en el select.
      for (let i = 1; i <= 9999; i++) {
        let letraValidaDNI = indiceValidoDNI[i%23];
        if (letra === letraValidaDNI) {
          optValidas++;

          let option = document.createElement("option");
          option.value = i;
          option.textContent = i.toString().padStart(4, "0")+letraValidaDNI;
          select.append(option);
        }
      }

      parrafo.textContent = `Elige un DNI de los ${optValidas} totales`;
    } else {
      parrafo.textContent = `Elige un DNI (Error: Letra pulsada invalida)`;
    }
  })
}