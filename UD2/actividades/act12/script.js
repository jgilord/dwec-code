"use strict"
{
  let form = document.createElement("form");
  form.method = "POST";
  form.action = "https://formsubmit.co/jgilord0103@g.educaand.es";

  document.body.append(form);

  let inputPalabraA = document.createElement("input");
  inputPalabraA.id = "palabra-a";
  inputPalabraA.name = "Palabra A";
  inputPalabraA.placeholder = "Palabra A";
  let labelPalabraA = document.createElement("label");
  labelPalabraA.textContent = "Palabra A";
  labelPalabraA.htmlFor = "palabra-a";

  let inputPalabraB = document.createElement("input");
  inputPalabraB.id = "palabra-b";
  inputPalabraA.name = "Palabra B";
  inputPalabraB.placeholder = "Palabra B";
  let labelPalabraB = document.createElement("label");
  labelPalabraB.textContent = "Palabra B";
  labelPalabraB.htmlFor = "palabra-b";

  let buttonSubmit = document.createElement("button");
  buttonSubmit.type = "submit";
  buttonSubmit.textContent = "Enviar";

  form.append(
    labelPalabraA,
    document.createElement("br"),
    inputPalabraA,
    document.createElement("br"),
    document.createElement("br"),
    labelPalabraB,
    document.createElement("br"),
    inputPalabraB,
    document.createElement("br"),
    document.createElement("br"),
    buttonSubmit
  );

  form.addEventListener("submit", (e) => {
    // e.preventDefault();
    if (!isAnagrama(inputPalabraA.value, inputPalabraB.value)) {
      e.preventDefault();
      mostrarMensajeError("Las palabras introducidas no son anagramas.", form);
    }
  })

  function isAnagrama(strA, strB) {
    let res = false;

    if (typeof strA === "string" && typeof strB === "string") {
      let arrayA = strA.toLowerCase().replaceAll(" ", "").split("");
      let arrayB = strB.toLowerCase().replaceAll(" ", "").split("");

      if (arrayA.length > 0 && arrayA.length === arrayB.length) {
        let numLetrasIgules = 0;
        for (let i = 0; i < arrayA.length; i++) {
          let cont = true;
          for (let j = 0; j < arrayB.length && cont; j++) {
            if (arrayB[j] !== null && arrayA[i] === arrayB[j]) {
              arrayB[j] = null;
              cont = false;
              numLetrasIgules++;
            }
          }
        }

        res = numLetrasIgules === arrayA.length;
      }
    }

    return res;
  }

  function mostrarMensajeError(str, elemento) {
    if (typeof str === "string" && elemento instanceof HTMLElement) {
      let p = document.createElement("p");
      p.classList.add("cError");
      p.textContent = str;

      elemento.insertAdjacentElement("afterend", p);
      setTimeout( () => {
        p.remove();
      }, 3000)
    }
  }
}