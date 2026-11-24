"use strict"
{
  // let formCompleto = document.getElementById("idForm1");

  // formCompleto.addEventListener("submit", (e) => {
  //   e.preventDefault();
  //   console.log(e);
  // })

  // formCompleto.nTexto.value = "Otro texto";
  // formCompleto.nUrl.value = "Otra URL";

  let inputText1 = document.querySelector("#idTexto1");

  if (inputText1 instanceof HTMLInputElement) {
    console.log(inputText1);
    console.log(inputText1.value);
    console.log(inputText1.getAttribute("value"));
    console.log(inputText1.getAttribute("name"));

    // inputText1.addEventListener("input", (e) => {
    //   // e.data es la letra exacta escrita en el input
    //   console.log(e.data);
    //   // e.target.value es el cotenido completo del input
    //   console.log(e.target.value);
    // });
    
    inputText1.addEventListener("change", (e) => {
      console.log(e.target.value);
    });
  }

  let textArea1 = document.querySelector("#idTextArea");
  if (textArea1 instanceof HTMLTextAreaElement) {
    // textArea1.oninput = function (e) {
    //   console.log(e.data);
    //   console.log(e.target.value);
    // };

    textArea1.onchange = (e) => {
      console.log("Perdida del foco con cambio:")
      console.log(e.data);
      console.log(e.target.value);
    };
  }

  let inputRadio = document.getElementsByName("nRadio");
  console.log("Hay", inputRadio.length, "opciones.");

  inputRadio.forEach(elemento => {
    // console.log(elemento);
    // console.log(elemento.value);
    console.log(elemento.value);
    console.log(elemento.nextElementSibling.textContent);
  });

  for (const elemento of inputRadio) {
    if (elemento instanceof HTMLInputElement) {
      // if (elemento.checked) {
      //   console.log(`Elemento elegido en ${elemento.value}`)
      // }

      elemento.addEventListener("change", (e) => {
        console.log(`Radio ${elemento.nextElementSibling.textContent}: elemento.value=${elemento.value}`)
        console.log(`Radio ${elemento.nextElementSibling.textContent}: this.value=${this.value}`)
        console.log(`Radio ${elemento.nextElementSibling.textContent}: e.target.value=${e.target.value}`)
      })
    }
  }

  let inputCheckbox = document.getElementsByName("nComidas");
  console.log("Hay", inputCheckbox.length, "opciones de nComidas.");

  for (const elemento of inputCheckbox) {
    if (elemento instanceof HTMLInputElement) {
      elemento.addEventListener("change", (e) => {
        if (elemento.checked) {
          console.log(`Checkbox ${elemento.nextElementSibling.textContent} checked: elemento.value=${elemento.value}`)
          // console.log(`Checkbox ${elemento.nextElementSibling.textContent}: this.value=${this.value}`)
          // console.log(`Checkbox ${elemento.nextElementSibling.textContent}: e.target.value=${e.target.value}`)
        }
      })
    }
  }
  
  let select = document.getElementById("idSelect1");
  console.log(`El select ${select.previousElementSibling.textContent}`)

  if (select instanceof HTMLSelectElement) {
    for (const element of select) {
      if (element instanceof HTMLOptionElement) {
        console.log(element);

        if (element.selected) {
          console.log(element.value, select.selectedIndex)
        }
      }
    }

    let arraySelect = Array.from(select.options);
    arraySelect.forEach(e => {
      console.log(`El lenguaje elegido es ${e.value} y tiene el valor ${e.textContent}`)
    })

    console.log(arraySelect[select.selectedIndex].value);

    select.addEventListener("change", (e) => {
      console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: select.selectedIndex=${select.selectedIndex}`)
      console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: arraySelect[select.selectedIndex].value=${arraySelect[select.selectedIndex].value}`)
      console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: arraySelect[select.selectedIndex].textContent=${arraySelect[select.selectedIndex].textContent}`)
    })
  }

  let inputDataList = document.querySelector("#idInputFrutas");
  let dataList = document.querySelector("#idFrutas");

  if (inputDataList instanceof HTMLInputElement && dataList instanceof HTMLDataListElement) {
    inputDataList.addEventListener("change", (e) => {
      console.log(`Input DataList: inputDataList.value=${inputDataList.value}`)
      // console.log(`Input DataList: ${inputDataList.textContent}`)

      let selectSeleccionado = Array.from(dataList.options).find((e) => e.value === inputDataList.value); 

      if (selectSeleccionado !== undefined) {
        console.log(`Input DataList: inputDataList.textContent=${selectSeleccionado.textContent}`)
      }
    })
  }
}