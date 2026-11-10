"use strict"
{
  // EXERCISE 3: Using prompt, ask a number N to an user and create in DOM an unordered list with N random numbers between 1 and 15 for each element in bold.

  let num = parseInt(prompt("Introduce un número: ", 10));

  let ul = document.createElement("ul");
  document.body.append(ul);

  for (let i = 0; i < num; i++) {
    let li = document.createElement("li");
    let numAleatorio = Math.floor(Math.random() * (16 - 1) + 1);
    ul.append(li);
    li.outerHTML = `<li><b>${numAleatorio}</b></li>`;
  }
}