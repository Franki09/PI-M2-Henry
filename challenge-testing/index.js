class CarritoCompra {
  constructor() {
    this.productos = [];
  }

  agregarProducto(prod) {
    this.productos.push(prod);
  }

  calcularTotal() {
    return this.productos.reduce((total, prod) => {
      return total + prod.precio;
    }, 0);
  }

  aplicarDescuento(desc) {
    return this.calcularTotal() * (1 - desc / 100);
    //Para calcular el porcentaje
  }
}

module.exports = CarritoCompra;
