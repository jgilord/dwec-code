"use strict"

// EJERCICIO PARA HACER EN CLASE
/**
  Usando una cookie llamada username, al cargar la página, verificar:
  - si la cookie no existe:
     - Indicarle al usuario que no está identificado.
     - Mostrarle un prompt para que introduzca su nombre de usuario.
     - Controlar si deja el prompt en blanco y hace click en cancelar.
  - si la cookie ya existe:
     - Saludar al usuario escribiendo en el DOM: ¡Bienvenido de nuevo, username!
  
  NOTA: excepto el prompt para pedirle los datos al usuario, todo debe escribirse en el DOM
   usando los elementos HTML que creas necesarios.
  NOTA2: luego, eliminar la cookie mediante un botón en el DOM y recargar la página para probar.
*/

{
  let usuario = await cookieStore.get("username");
  let p = document.createElement("p");
  document.body.append(p);

  if (!usuario) {
    p.textContent = "Usuario no identificado."
    usuario = "";

    do {
      usuario = prompt("Introduce tu nombre de usuario:");
    } while (!usuario);

    await cookieStore.set({
      name: "username",
      value: usuario
    })

    p.textContent = `¡Bienvenido de nuevo, ${usuario}!`
  } else {
    p.textContent = `¡Bienvenido de nuevo, ${usuario.value}!`
  }
}