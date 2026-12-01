"use strict"
{
  const provinciasConMunicipios = [
    {name: "Alicante", value: "alicante", municipios: [
      {name: "Alicante Capital", value: "alicante-capital"},
      {name: "Elche", value: "elche"},
      {name: "Orihuela", value: "orihuela"}
    ]},

    {name: "Castellón", value: "castellon", municipios: [
      {name: "Castellón Capital", value: "castellon-capital"},
      {name: "Oropesa", value: "oropesa"},
      {name: "Vinaroz", value: "vinaroz"}
    ]},

    {name: "Valencia", value: "valencia", municipios: [
      {name: "Valencia Capital", value: "valencia-capital"},
      {name: "Torrent", value: "torrent"},
      {name: "Mislata", value: "mislata", selected: true}
    ]}
  ]

  let selectProvincia = document.getElementById("selectProvincia");
  let selectMunicipio = document.getElementById("selectMunicipio");

  if (selectProvincia instanceof HTMLSelectElement && selectMunicipio instanceof HTMLSelectElement) {
    provinciasConMunicipios.forEach((provincia) => {
      let select = document.createElement("option");
      select.textContent = provincia.name;
      select.value = provincia.value;

      selectProvincia.insertAdjacentElement("beforeend", select);
    })

    selectProvincia.addEventListener("change", () => {
      let provincia = provinciasConMunicipios.find((e) => e.value === selectProvincia.value);

      // Vacio el select de municipios
      let selectMunicipiosAnt = document.querySelectorAll(".select-municipio");
      for (let selectAnt of selectMunicipiosAnt) {
        selectAnt.remove();
      }

      selectMunicipio.selectedIndex = 0;

      provincia.municipios.forEach((municipio) => {
        let select = document.createElement("option");
        select.textContent = municipio.name;
        select.value = municipio.value;
        select.selected = municipio.selected || false;
        select.classList.add("select-municipio");

        selectMunicipio.insertAdjacentElement("beforeend", select);
      })
    })
  }
}