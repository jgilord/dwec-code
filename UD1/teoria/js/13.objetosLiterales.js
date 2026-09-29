"use strict"
{
  let persona = [
    {
      nombre: "Joseda",
      edad: 19,
      ciudad: "Montellano"
    },
    {
      nombre: "Hugo",
      edad: 18,
      ciudad: "Tocina"
    },
    {
      nombre: "Mario",
      edad: 19,
      ciudad: "Dos Hermanas"
    }
  ]

  console.log(persona[0]);
  console.log(persona[0].edad);
  persona[0].nombre = "José David";
  console.log(persona[0]);

  let animal = {
    tipo: "gato",
    patas: 4,
    bigotes: true,
    dimensiones: {
      alto: 40,
      ancho: 20,
      largo: 50
    },
    maullar() {
      console.log(`Soy un ${this.tipo} que hace miahogo`);
    }
  }

  console.table(animal.dimensiones.largo);

  animal.dimensiones.alto = 20;

  console.log(`El ${animal.tipo} mide ${animal.dimensiones.alto}cm de alto.`)
  animal.maullar();

  console.log(Object.keys(animal));
  console.log(Object.values(animal));

  // DESTRUCTURING
  const {tipo, patas, bigotes, dimensiones, maullar} = animal; // Asignación por copia
  console.log(tipo);
  console.log(patas);
  console.log(bigotes);
  console.log(dimensiones);
  // maullar();

  const {alto:alto2, ancho, largo} = animal.dimensiones;

  console.log(alto2);

  // unir 2 objetos literales
  const producto = {
    nombreProducto: "Reloj",
    tipo: "Bolsillo",
    tamanio: "grande"
  }
  const colores = {
    esfera: "blanco",
    correa: "negro"
  }

  // Por referencia
  const productoCompleto = {producto, colores};
  console.log(productoCompleto.producto.nombreProducto);
  producto.nombreProducto = "Anillo";
  console.log(productoCompleto.producto.nombreProducto);

  // Por copia
  const copiaProductoCompleto = {...producto, ...colores};
  console.log(copiaProductoCompleto.nombreProducto);
  producto.nombreProducto = "Correa   ";
  console.log(copiaProductoCompleto.nombreProducto);
}