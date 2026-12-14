"use strict"
{
  // Función para el valor RGB entre 0 y 255
  function getRandomRGB() {
    return Math.floor(Math.random() * 256);
  }

  // Función del mensaje de error, crea un p con el texto que le paso, con la clase de error y lo coloca despues del elemento pasado
  function mostrarMensajeError(mensaje, elemento) {
    if (typeof mensaje === "string" && elemento instanceof HTMLElement) {
      let p = document.createElement("p");
      p.textContent = mensaje;
      p.classList.add("error");
      elemento.insertAdjacentElement("afterend", p);

      setTimeout(() => {
        p.remove()
      }, 3000);
    }
  }

  // Obtengo la checkbox de colores y creo un select de colores con id selectColores
  let checkboxColores = document.getElementById("colores");
  let selectColores = document.createElement("select");
  selectColores.id = "selectColores";

  // El instanceof para el autocompletado de vscode
  if (checkboxColores instanceof HTMLInputElement) {
    checkboxColores.addEventListener("change", () => {
      console.log(checkboxColores.checked)

      if (checkboxColores.checked) {
        let divColores = document.querySelector(".colores");
        divColores.insertAdjacentElement("afterend", selectColores);

        let optionDefault = document.createElement("option");
        optionDefault.value = null;
        optionDefault.disabled = true;
        optionDefault.textContent = "Selecciona un color";
        optionDefault.selected = true;

        selectColores.append(optionDefault);

        for (let i = 0; i < 10; i++) {
          let optionColor = document.createElement("option");
          let rgb = `rgb(${getRandomRGB()}, ${getRandomRGB()}, ${getRandomRGB()})`;
          optionColor.value = rgb;
          optionColor.textContent = rgb;
          optionColor.style.backgroundColor = rgb;

          selectColores.append(optionColor);
        }

      } else {
        // Lo quito del dom.
        selectColores.remove();

        // Elimino lo que tiene dentro.
        selectColores.innerHTML = "";
      }
    })
  }

  selectColores.addEventListener("change", (e) => {
    document.body.style.backgroundColor = e.target.value;
  })

  // EJ2
  function validarUsuario(campoUsuario) {
    let res = false;

    if (campoUsuario instanceof HTMLInputElement) {
      if (!/[1-9]|\s/.test(campoUsuario.value) && campoUsuario.value.length > 0 && campoUsuario.value.length <= 5) {
        res = true;
      } else {
        mostrarMensajeError("El campo usuario es inválido.", campoUsuario);
      }
    }

    return res;
  }

  function validarMensaje(campoMensaje) {
    let res = false;

    if (campoMensaje instanceof HTMLTextAreaElement) {
      if (campoMensaje.value.length > 5 && !/¡|¿/.test(campoMensaje.value)) {
        res = true;
      } else {
        mostrarMensajeError("El campo mensaje es inválido.", campoMensaje);
      }
    }

    return res;
  }

  function validarColoresPreferidos(camposColores) {
    let res = 0;

    // Los checkboxes de colores los he cogido por el name y he visto que me da el radio node list y este tiene el foreach que da
    // cada checkbox y de cada checkbox miro si esta checked sumo uno y si al final tengo mas de dos pues devuelvo true
    if (camposColores instanceof RadioNodeList) {
      camposColores.forEach(e => {
        if (e.checked) {
          res++;
        }
      })

      if (!(res >= 2)) {
        // Como el radio node list no es un elemento pues pongo el mensaje despues del contenedor que tiene todos los checkboxes
        mostrarMensajeError("No has seleccionado al menos dos colores.", document.querySelector(".divColores"));
      }
    }

    return res >= 2;
  }
  
  let form = document.querySelector(".formulario");

  // El instanceof para el autocompletado de vscode
  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (e) => {
      let usuarioValido = validarUsuario(form.usuario);
      let mensajeValido = validarMensaje(form.mensaje);
      let colorPrefeValido = validarColoresPreferidos(form.color_preferido);
      
      // Verifiacaciones mias de debug
      // console.log("usuarioValido", usuarioValido);
      // console.log("mensajeValido", mensajeValido);
      // console.log("colorPrefeValido", colorPrefeValido);

      // Solo cancelo cuando alguna falla
      if (!(usuarioValido && mensajeValido && colorPrefeValido)) {
        e.preventDefault();
      }
    })
  }
}