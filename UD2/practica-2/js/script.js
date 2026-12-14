"use strict"
{

  function mostrarMensajeError(mensaje, elemento) {
    if (typeof mensaje === "string" && elemento instanceof HTMLElement) {
      let p = document.createElement("p");
      p.textContent = mensaje;
      p.style.color = "red";
      p.style.fontSize = "1.5rem";
      p.style.margin = 0;
      elemento.insertAdjacentElement("afterend", p);

      setTimeout(() => {
        p.remove();
      }, 4000);
    }
  }

  function validarNombreApellidos(nombreApellidos) {
    let res = false;

    if (nombreApellidos instanceof HTMLInputElement) {
      // Pongo trim por si acaso metes muchos espacios solos, para mi eso sería vacio.
      // Si se quiere permitir espacios solo pues se quita el trim() y ya.
      if (nombreApellidos.value.trim().length === 0 || /[0-9]/.test(nombreApellidos.value)) {
        mostrarMensajeError("El campo Nombre y apellidos no puede tener números ni estar vacío.", nombreApellidos);
      } else {
        res = true;
      }
    }

    return res;
  }

  function validarFechaNacimiento(fechaNacimiento) {
    let res = false;

    if (fechaNacimiento instanceof HTMLInputElement) {
      // Si no se pone fecha mes y día ni se revice valor entonces con ver que no tenga nada ya sabemos que esta vacio
      if (!fechaNacimiento.value || parseInt(fechaNacimiento.value.split("-")[0]) >= 2010) {
        mostrarMensajeError("El campo Fecha de nacimiento debe ser anterior a 2010 y no estar vacío.", fechaNacimiento);
      } else {
        res = true;
      }
    }

    return res;
  }

  function validarEmail(email) {
    let res = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(email.value);

    if (!res) {
      mostrarMensajeError("El campo email tiene que contener un email válido.", email);
    }

    return res;
  }

  function validarSexo(radioSexo) {
    let res = ["HOMBRE", "MUJER", "OTRO"].indexOf(radioSexo.value) !== -1;

    if (!res) {
      let divRadio = document.querySelector(".divRadio");
      mostrarMensajeError("Tienes que haber seleccionado algún sexo.", divRadio);
    }

    return res;
  }

  function validarAficiones(aficiones) {
    // Aqui recorro el node list y cuento cuantos estan checked
    let res = 0;

    if (aficiones instanceof RadioNodeList) {
      for (let aficion of aficiones) {
        if (aficion.checked) {
          res++;
        }
      }
    }

    if (res >= 2) {
      res = true;
    } else {
      res = false;
      let divAficiones = document.querySelector(".divAficiones");
      mostrarMensajeError("Al menos debes marcar dos aficiones.", divAficiones);
    }

    return res;
  }
  
  function validarCiudad(listaCiudades) {
    // console.log(listaCiudades.value)
    let res = listaCiudades.value !== "Almería";

    if (!res) {
      let divCiudades = document.querySelector(".divCiudades");
      mostrarMensajeError("Al menos debes elegir una ciudad que no sea la primera (Almería).", divCiudades);
    }

    return res;
  }

  function validarMensaje(mensaje) {
    if (mensaje instanceof HTMLTextAreaElement) {
      let res = mensaje.value.length >= 10 && mensaje.value.split(" ").length >= 2;

      if (!res) {
        mostrarMensajeError("El mensaje debe tener al menos 2 palabras y una longitud mínima de 10 caracteres.", mensaje);
      }

      return res;
    }
  }



  let form = document.querySelector(".formulario");
  // Instance of para el autocompletado de vscode
  if (form instanceof HTMLFormElement) {
    let nombreApellidos = form.idNombreApellidos;
    let fechaNacimiento = form.idFechaNacimiento;
    let email = form.idCorreo;
    let radioSexo = form.nsexo;
    let aficiones = form.aficiones;
    let listaCiudades = form.idListaCiudades;
    let mensaje = form.idMensaje;

    // Validaciones al salir del campo tanto de apellidos como de fecha de nacimieto
    if (nombreApellidos instanceof HTMLInputElement) {
      nombreApellidos.addEventListener("blur", () => {
        validarNombreApellidos(nombreApellidos);
      })
    }
    
    if (fechaNacimiento instanceof HTMLInputElement) {
      fechaNacimiento.addEventListener("blur", () => {
        validarFechaNacimiento(fechaNacimiento);
      })
    }

    form.addEventListener("submit", (e) => {
      let nombreApellidosValido = validarNombreApellidos(nombreApellidos);
      let fechaNacimientoValida = validarFechaNacimiento(fechaNacimiento);

      let EmailValido = validarEmail(email);
      let sexoValido = validarSexo(radioSexo);
      let aficionesValido = validarAficiones(aficiones);
      let ciudadValida = validarCiudad(listaCiudades);
      let mensajeValida = validarMensaje(mensaje);

      // Miro que todas sean validas si no pues no se envia con el prevent default
      if (!(nombreApellidosValido && EmailValido && fechaNacimientoValida && sexoValido && aficionesValido && ciudadValida && mensajeValida)) {
        e.preventDefault();
      }
    })

  }
}