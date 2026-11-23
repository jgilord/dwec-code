"use strict"
{
  function getRandomRGB() {
    return Math.floor(Math.random() * 256);
  }
  document.body.addEventListener("dblclick", (e) => {
    document.body.style.backgroundColor = `rgb(${getRandomRGB()}, ${getRandomRGB()}, ${getRandomRGB()})`
  })
}