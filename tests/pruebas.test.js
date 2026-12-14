const assert = require('assert');

// Simulación CP-07: Cálculo automático de cuenta (RF-06 / HU-02)
function calcularTotalCuenta(precioPlato, cantidad) {
  return precioPlato * cantidad;
}

// Simulación CP-10: Descuento de inventario por receta (RF-08 / HU-05)
function descontarInventario(stockInicial, gramosPorPlato, platosVendidos) {
  const consumo = gramosPorPlato * platosVendidos;
  if (stockInicial < consumo) throw new Error('Stock insuficiente');
  return stockInicial - consumo;
}

// Ejecución de Pruebas Automatizadas
console.log('Ejecutando CP-07: Cobrar 2 platos de S/ 12...');
assert.strictEqual(calcularTotalCuenta(12, 2), 24, 'Error en cálculo de cuenta');
console.log('CP-07 APROBADO: Total S/ 24');

console.log('Ejecutando CP-10: Descontar 200g x 2 platos de 1000g de carne...');
assert.strictEqual(descontarInventario(1000, 200, 2), 600, 'Error en descuento de stock');
console.log('CP-10 APROBADO: Quedan 600g en almacén');