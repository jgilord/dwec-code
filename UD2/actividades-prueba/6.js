"use strict"
{
  // EXERCISE 6: Create a paragraph with your name and put it after the end of unorderer list in exercise three
  
  let num = parseInt(prompt("Introduce un número: ", 10));

  let ul = document.createElement("ul");
  document.body.append(ul);

  for (let i = 0; i < num; i++) {
    let li = document.createElement("li");
    let numAleatorio = Math.floor(Math.random() * (16 - 1) + 1);
    ul.append(li);
    li.outerHTML = `<li><b>${numAleatorio}</b></li>`;
  }

  ul.insertAdjacentHTML("afterend", "<p>José David</p>");
}