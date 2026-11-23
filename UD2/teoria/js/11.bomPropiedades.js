"use strict"
{
  console.log("window.location: \n", window.location);
  console.log("window.location.href: \n", window.location.href);
  console.log("window.location.origin: \n", window.location.origin);
  console.log("window.location.protocol: \n", window.location.protocol);
  console.log("window.location.host: \n", window.location.host);
  console.log("window.location.hostname: \n", window.location.hostname);
  console.log("window.location.port: \n", window.location.port);
  console.log("window.location.pathname: \n", window.location.pathname);

  console.log("window.history: \n", window.history);
  // window.history.back()

  let buttonAtras = document.createElement("button");
  buttonAtras.textContent = "🡠 Atrás";
  buttonAtras.addEventListener("click", () => {
    window.history.back();
    // window.history.go(-1);
  })

  let buttonAlante = document.createElement("button");
  buttonAlante.textContent = "Adelante 🡢";
  buttonAlante.addEventListener("click", () => {
    window.history.forward();
    // window.history.go(1);
  })

  let buttonReload = document.createElement("button");
  buttonReload.textContent = "⭮";
  buttonReload.addEventListener("click", () => {
    window.history.go();
    // window.history.go(0);
    // window.location.reload();
  })

  document.body.appendChild(buttonAtras);
  document.body.appendChild(buttonAlante);
  document.body.appendChild(buttonReload);

  console.log("window.navigator: \n", window.navigator);
  console.log("window.navigator.userAgent: \n", window.navigator.userAgent);
  // console.log("window.navigator.connection: \n", window.navigator.connection);

  document.body.append(document.createElement("br"));
  document.body.append(document.createElement("br"));

  let buttonLocation = document.createElement("button");
  buttonLocation.textContent = "Geolocalizar";
  buttonLocation.addEventListener("click", () => {
    // window.navigator.geolocation.getCurrentPosition(function, error, opciones)
    window.navigator.geolocation.getCurrentPosition((pos) => {
      let coordenadas = pos.coords;
      console.log("Tu ubicación actual es:", coordenadas);
      console.log("- Latitude  :", coordenadas.latitude);
      console.log("- Longitude :", coordenadas.longitude);
      console.log("- Accuracy  :", coordenadas.accuracy);
    }, (e) => {
      console.error(e.code + " - " + e.message);
    }, {
      maximunAge: 0,
      timeout: 0,
      enableHighAccuracy: true
    });
  });

  document.body.appendChild(buttonLocation);

  document.body.append(document.createElement("br"));
  document.body.append(document.createElement("br"));

  let ventana = null;

  let buttonAbrir = document.createElement("button");
  buttonAbrir.textContent = "Abrir Ventana";
  buttonAbrir.addEventListener("click", () => {
    ventana = window.open("https://juntadeandalucia.es/");
  });

  let buttonCerrar = document.createElement("button");
  buttonCerrar.textContent = "Cerrar Ventana";
  buttonCerrar.addEventListener("click", () => {
    if (ventana !== null) {
      ventana.close();
    }
  });

  let buttonImprimir = document.createElement("button");
  buttonImprimir.textContent = "Imprimir Ventana";
  buttonImprimir.addEventListener("click", () => {
    window.print()
  });

  document.body.append(buttonAbrir, buttonCerrar, buttonImprimir);
}