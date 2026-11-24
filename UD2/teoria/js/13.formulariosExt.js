"use strict"
{
  let form = document.querySelector("#idForm");

  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("funciona");
    })
  }
}