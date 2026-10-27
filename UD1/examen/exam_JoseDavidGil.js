"use strict"
{
  let usuarios = [
    {nombre: "Pepa Márquez Sete", DNI: "21147465T", edad: 6},
    {nombre: "Federico García Molina", DNI: "24545535G", edad: 32},
    {nombre: "María González Mújica", DNI: "45678912L", edad: 4},
    {nombre: "Ángel García Álvarez", DNI: "28765000G", edad: 14}
  ]

  // Veo aqui mejor const porque nunca va a cambiar.
  const indiceValidoDNI = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E'];

  // Función auxiliar para quitar tildes, simplemente remplazo todas las letras con tiles tanto minusculas como mayusculas de un string
  function quitarTildes(string) {
    let res = null;

    if (typeof string === "string") {
      res = string;
      let caracteresRemplazables = [
        {org: "á", rep: "a"},
        {org: "é", rep: "e"},
        {org: "í", rep: "i"},
        {org: "ó", rep: "o"},
        {org: "ú", rep: "u"}
      ]

      caracteresRemplazables.forEach((caracter) => {
        res = res.replaceAll(caracter.org.toUpperCase(), caracter.rep.toUpperCase());
        res = res.replaceAll(caracter.org, caracter.rep);
      })
    }

    return res;
  }

  // Función auxiliar de validar DNI
  function validarDNI(DNI) {
    let res = false;

    if (typeof DNI === "string" && /^[0-9]{8}[A-Z]$/i.test(DNI)) {
      let restoDNI = parseInt(DNI)%23;

      // Comparo el índice válido con la última letra del DNI en mayúsculas
      res = indiceValidoDNI[restoDNI] === DNI.substring(DNI.length-1).toUpperCase();
    }

    return res;
  }

  // Función auxiliar para comprobar si un número base es primo o no
  function esPrimo(num) {
    let res = false;

    if (num > 0) {
      res = true;
      for (let i = 2; i < num && res; i++) {
        if (num%i === 0) {
          res = false;
        }
      }
    }

    return res;
  }

  function ejercicio1(usuarios) {
    let res = null;

    // Aquí solo verifico que me llegue un array, ya que según la nota los usuarios vienen validos.
    if (usuarios instanceof Array) {
      res = usuarios.map((usuario) => {
        let nombreSplited = usuario.nombre.split(" ");

        // Aqui uso una función que está arriba simplemente para quitar las tildes de un string, me parece mas cómodo y limpio así
        let primeraLetraNombre = quitarTildes(nombreSplited[0]).toLowerCase().substring(0, 1);
        let primerasTresLetrasApellido1 = quitarTildes(nombreSplited[1]).toLowerCase().substring(0, 3);
        let primerasTresLetrasApellido2 = quitarTildes(nombreSplited[2]).toLowerCase().substring(0, 3);
        let ultimosTresDigitosDNI = usuario.DNI.substring(5, 8);
        
        return primeraLetraNombre+primerasTresLetrasApellido1+primerasTresLetrasApellido2+ultimosTresDigitosDNI;
      })
    }

    return res;
  }

  function ejercicio2(usuarios) {
    let res = null;

    if (usuarios instanceof Array) {
      // Si siempre se tienen que devolver los DNIs con letra mayuscula pues agrego el .toUpperCase() si no se podría quitar, depende lo que se pida, no afecta a la lógica del código.
      let DNIsUsuarios = usuarios.map((usuario) => usuario.DNI.toUpperCase());

      // Aqui uso la función separada de validarDNI para que este más claro
      res = DNIsUsuarios.filter(DNI => validarDNI(DNI));
    }

    return res;
  }

  function ejercicio3(usuarios) {
    let res = null;

    if (usuarios instanceof Array) {
      // Saco num aleatorio entre 1 y 10 incluidos
      let numAleatorio = Math.floor(Math.random() * (11 - 1) + 1);

      // Copio el array de usuarios para no modificarlo
      res = [...usuarios];

      res.sort((u1, u2) => {
        if (numAleatorio%2 === 0) {
          return u2.edad - u1.edad;
        } else {
          return u1.nombre.length - u2.nombre.length;
        }
      })
    }

    return res;
  }

  function ejercicio4(usuarios) {
    let res = null;

    if (usuarios instanceof Array) {
      // Saco las edades a parte
      res = usuarios.map((usuario) => usuario.edad);

      // Filtro por las que su mitad es un número primo
      res = res.filter(edad => esPrimo(edad/2));

      // Ordeno de menor a mayor
      res.sort((e1, e2) => e1 - e2);
    }

    return res;
  }

  console.log("=== ARRAY USUARIOS ORIGINAL ===")
  console.log(usuarios);

  console.log("=== EJERCICIO 1 ===")
  console.log(ejercicio1(usuarios));

  console.log("=== EJERCICIO 2 ===")
  console.log(ejercicio2(usuarios));

  console.log("=== EJERCICIO 3 ===")
  console.log(ejercicio3(usuarios));

  console.log("=== EJERCICIO 4 ===")
  console.log(ejercicio4(usuarios));
}