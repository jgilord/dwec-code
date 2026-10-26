"use strict"
{
  console.log(window);
  console.log(window.document);
  console.log(window.document.documentElement);

  // Window en este caso es redundante
  console.log(document.documentElement);

  // Head del doc
  console.log("\n--- DOCUMENT HEAD ---");
  console.log(document.head);

  console.log("\n--- DOCUMENT BODY ---");
  console.log(document.body);

  console.log("\n--- DOCUMENT DOCTYPE ---");
  console.log(document.doctype);

  console.log("\n--- DOCUMENT CHARSET ---");
  console.log(document.characterSet);

  console.log("\n--- DOCUMENT LANG ---");
  console.log(document.documentElement.lang);

  console.log("\n--- DOCUMENT TITLE ---");
  console.log(document.title);

  console.log("\n--- DOCUMENT LINKS ---");
  console.log(document.links);

  console.log("\n--- DOCUMENT IMAGES ---");
  console.log(document.images);

  console.log("\n--- DOCUMENT FORMS ---");
  console.log(document.forms);

  console.log("\n--- DOCUMENT STYLESHEETS ---");
  console.log(document.styleSheets);

  console.log("\n--- DOCUMENT SCRIPTS ---");
  console.log(document.scripts);

  console.log("\n--- HTML ELEMENTS Y COLLECTIONS ---");
  // Son solo los objetos HTML de nuestro index
  // Collections pues es un conjunto de estos elementos
  let myHTMLco = document.links;
  // for (let i = 0; i < myHTMLco.length; i++) {
  //   console.log(myHTMLco.item(i));
  // }

  for (const elem of myHTMLco) {
    console.log(elem);
  }

  console.log("\n--- Node ---");
  // Son todos las lineas del HTML, tanto objetos, texto, comentarios...
}