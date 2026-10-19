"use strict"
{
  class Punto {
    x;
    y;

    constructor(x = 0, y = 0) {
      this.x = x;
      this.y = y;
    }

    get y() {
      return this.y;
    }
    set y(value) {
      this.y = value;
    }
    get x() {
      return this.x;
    }
    set x(value) {
      this.x = value;
    }

    static distancia(p1, p2) {
      let dx = p1.x-p2.x;
      let dy = p1.y-p2.y;

      return Math.sqrt(dx*dy + Math.pow(dy, 2));
    }

    multiplicaCordenadas() {
      return this.x*this.y;
    }
  }

  let p = new Punto(10, 10);
  console.log(p);
  console.log(Punto.distancia(new Punto(0, 0), p));

  p.x = 20;
  p.y = 20;

  console.log(p);
  
  // Punto protegido
  class PuntoProtegido {
    #x;
    #y;

    constructor(x = 0, y = 0) {
      this.#x = x;
      this.#y = y;
    }

    get y() {
      return this.#y;
    }
    set y(v) {
      this.#y = v;
    }
    get x() {
      return this.#x;
    }
    set x(v) {
      this.#x = v;
    }

    static distancia(p1, p2) {
      let dx = p1.x-p2.x;
      let dy = p1.y-p2.y;

      return Math.sqrt(dx*dy + Math.pow(dy, 2));
    }

    multiplicaCordenadas() {
      return this.#x*this.#y;
    }
  }
  
  let p2 = new PuntoProtegido(10, 10);
  console.log(p2);
  console.log(Punto.distancia(new PuntoProtegido(0, 0), p));

  p2.x = 20;
  p2.y = 20;

  console.log(p2);

  class Punto3d extends PuntoProtegido {
    #z;

    constructor(x = 0, y = 0, z = 0) {
      super(x, y);
      this.#z = z;
    }

    get z() {
      return this.#z;
    }
    set z(v) {
      this.#z = v;
    }
  }

  let punto3d = new Punto3d(5, 4, 6)
  console.log(punto3d);
}