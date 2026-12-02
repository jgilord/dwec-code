"use strict"
{
  let str = "HOLA CARACOLA";
  let strJson = JSON.stringify(str);
  console.log(`str ->`,str);
  console.log(`JSON.stringify(str) ->`,strJson);

  let informacionOrg = JSON.parse(strJson);
  console.log(`JSON.parse(strJson) ->`,informacionOrg);

  console.log("-------------------------------------------------------------------");

  let miArray = new Array();
  miArray[0] = "hola mundo";
  miArray[1] = "hola galaxia";
  console.log(`miArray ->`,miArray);

  let miArrayJson = JSON.stringify(miArray);
  console.log(`JSON.stringify(miArray) ->`,miArrayJson);

  let miArrayOrg = JSON.parse(miArrayJson);
  console.log(`JSON.parse(miArrayJson) ->`,miArrayOrg);

  console.log("-------------------------------------------------------------------");

  let miObjLit = {
    nombre: "Juan",
    edad: 20,
    dni: "12345678Z"
  }
  console.log(`miObjLit ->`,miObjLit);

  let miObjLitJson = JSON.stringify(miObjLit);
  console.log(`JSON.stringify(miObjLit) ->`,miObjLitJson);

  let miObjLitOrg = JSON.parse(miObjLitJson);
  console.log(`JSON.parse(miObjLitJson) ->`,miObjLitOrg);

  console.log("-------------------------------------------------------------------");

  let miArrayOL = [
    {nombre: "Juan", edad: 20, dni: "12345678Z"},
    {nombre: "Jacabo", edad: 28, dni: "12345678Z"}
  ]
  console.log(`miArrayOL ->`,miArrayOL);

  let miArrayOLJson = JSON.stringify(miArrayOL);
  console.log(`JSON.stringify(miArrayOL) ->`,miArrayOLJson);

  let miArrayOLOrg = JSON.parse(miArrayOLJson);
  console.log(`JSON.parse(miArrayOLJson) ->`,miArrayOLOrg);
}