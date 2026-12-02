"use strict"
{
  const dia = 24 * 60 * 60 * 1000;

  cookieStore.set({
    name: "username",
    value: "Pedro Feijoo",
    expires: Date.now() + dia
  });
  cookieStore.get("username").then((res) => {
    console.log(res)
  });
  
  console.log("-------------------------------------------------------------------");
  
  cookieStore.set({
    name: "username",
    value: "Santiago Sánchez",
    expires: Date.now() + dia
  });
  cookieStore.get("username").then((res) => {
    console.log(res)
  });

  console.log("-------------------------------------------------------------------");

  cookieStore.set({
    name: "nombreUsuario",
    value: "Amancio Ortega",
    expires: Date.now() + dia
  });
  cookieStore.get("nombreUsuario").then((res) => {
    console.log(res)
  });

  let cookieNomUsu = await cookieStore.get("nombreUsuario");

  console.log(cookieNomUsu);

  cookieStore.delete("username");
  
  cookieNomUsu = await cookieStore.get("username");
  console.log(cookieNomUsu);

  // console.log(getCookie("Hola"));
}