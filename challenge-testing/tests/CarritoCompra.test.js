//? Desarrolla una clase en JavaScript llamada CarritoCompra que represente un carrito de compras.
//? La clase debe tener los siguientes métodos:

// // * constructor(): Inicializa el carrito como un array vacío.

// // * agregarProducto(producto): Recibe un objeto representando un producto y lo agrega al carrito.

//* calcularTotal(): Calcula el total de la compra sumando los precios de todos los productos en el carrito.

//* aplicarDescuento(porcentaje): Aplica un descuento al total de la compra según el porcentaje especificado.

//? Escribir pruebas unitarias utilizando Jest para asegurarte
//? de que la clase CarritoCompra funciona correctamente en diferentes escenarios.

const CarritoCompra = require("../index");

describe("CarritoCompra debe tener", () => {
  let carrito;
  let producto1 = { nombre: "Camisa", precio: 20 };
  let producto2 = { nombre: "zapatos", precio: 30 };
  let producto3 = { nombre: "pantalon", precio: 50 };

  beforeEach(() => {
    carrito = new CarritoCompra();
  });
  //! Sirve para preparar el entorno de pruebas asegurando que cada test empiece limpio,
  //! sin residuos de otros tests.

  it("se debe inicializar el carrito como un array vacío.", () => {
    expect(carrito.productos).toEqual([]);
    // expect(carrito.productos.length).toBe(0); otra manera de hacerlo
  });

  it("debe agregar un producto al carrito", () => {
    expect(carrito.agregarProducto).toBeDefined();
    expect(typeof carrito.agregarProducto).toBe("function");
    //opcional para verificar que la funcion exista y sea una funcion
    carrito.agregarProducto(producto1);
    expect(carrito.productos.length).toBe(1);
    expect(carrito.productos).toContainEqual(producto1);
  });

  it("debe calcular el total de la compra sumando los precios del producto", () => {
    expect(carrito.calcularTotal).toBeDefined();
    expect(typeof carrito.calcularTotal).toBe("function");
    //opcional para verificar que la funcion exista y sea una funcion
    carrito.agregarProducto(producto1);
    carrito.agregarProducto(producto2);
    carrito.agregarProducto(producto3);
    expect(carrito.calcularTotal()).toBe(100);
  });

  it("debe aplicar un descuento al total de la compra según el porcentaje especificado.", () => {
    expect(carrito.aplicarDescuento).toBeDefined();
    expect(typeof carrito.aplicarDescuento).toBe("function");
    //opcional para verificar que la funcion exista y sea una funcion
    carrito.agregarProducto(producto1);
    carrito.agregarProducto(producto2);
    carrito.agregarProducto(producto3);
    expect(carrito.aplicarDescuento(10)).toBe(90);
    expect(carrito.aplicarDescuento(0)).toBe(carrito.calcularTotal());
  });
});
