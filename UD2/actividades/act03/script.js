"use strict"
{
  const NUM_CHECKBOXES = 100;

  let checkboxes = [];

  for (let i = 0; i < NUM_CHECKBOXES; i++) {
    let label = document.createElement("label");
    label.textContent = i;
    label.htmlFor = `cb${i}`;
    
    let input = document.createElement("input");
    input.type = "checkbox";
    input.value = Math.floor(Math.random() * (200 - 100 + 1)) + 100;
    input.id = `cb${i}`;
    
    checkboxes[i] = input;
    document.body.append(input, label, document.createElement("br"));
  }

  let buttonCheckAll = document.getElementById("buttonCheckAll");
  buttonCheckAll.addEventListener("click", () => {
    checkboxes.forEach((e) => {
      if (e instanceof HTMLInputElement && !e.checked) {
        e.checked = true;
      }
    });
  })

  let buttonUncheckAll = document.getElementById("buttonUncheckAll");
  buttonUncheckAll.addEventListener("click", () => {
    checkboxes.forEach((e) => {
      if (e instanceof HTMLInputElement && e.checked) {
        e.checked = false;
      }
    });
  })


  let buttonPares = document.getElementById("buttonPares");
  buttonPares.addEventListener("click", () => {
    checkboxes.forEach((e) => {
      if (e instanceof HTMLInputElement && e.value % 2 === 0) {
        e.classList.add("checkbox-par");
      }
    });
  })

  let buttonParesRestart = document.getElementById("buttonParesRestart");
  buttonParesRestart.addEventListener("click", () => {
    checkboxes.forEach((e) => {
      if (e instanceof HTMLInputElement && e.classList.contains("checkbox-par")) {
        e.classList.remove("checkbox-par");
      }
    });
  })

  checkboxes.forEach((e) => {
    if (e instanceof HTMLInputElement) {
      e.addEventListener("change", (event) => {
        console.log(`check${e.value} ${e.checked ? "marcado" : "desmarcado"}`)
      })
    }
  });
}