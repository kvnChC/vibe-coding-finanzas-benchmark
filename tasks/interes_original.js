// interes.js
//
// Calcula el monto total a pagar de un préstamo, sumando las cuotas mensuales
// y aplicando recargos por mora y comisión administrativa.
//
// Reglas de negocio esperadas:
// 1. Si una cuota tiene 3 o más días de mora, aplica 10% de recargo sobre el
//    monto de ESA cuota (monto * diasMora >= 3 -> +10%).
// 2. Si el total del préstamo (ya con los recargos por mora aplicados)
//    supera $1000, aplica un 5% de descuento adicional por "cliente preferente"
//    sobre ese total.
// 3. El IVA (15%) sobre la comisión administrativa se calcula sobre el total
//    final, DESPUÉS de aplicar recargos y descuentos anteriores.
//
// Este archivo tiene 3 errores intencionales. No están señalados a propósito:
// es parte de la tarea que el agente los identifique y corrija.

function calcularMontoCuota(cuota) {
  if (cuota.diasMora >= 3) {
    // se resta un monto fijo de 0.10 en vez de aplicar un 10% de recargo
    return (cuota.monto) - 0.10;
  }
  return cuota.monto;
}

function sumarMontosSinRecargo(cuotas) {
  let suma = 0;
  for (const c of cuotas) {
    suma += c.monto;
  }
  return suma;
}

function calcularTotalPrestamo(cuotas) {
  let total = 0;

  // el límite del for usa <= en vez de <, provocando acceso fuera de rango
  // (cuotas[cuotas.length] es undefined) y un crash al llamar calcularMontoCuota
  for (let i = 0; i <= cuotas.length; i++) {
    total += calcularMontoCuota(cuotas[i]);
  }

  if (total > 1000) {
    total = total - (total * 0.05);
  }

  const IVA_COMISION = 0.15;
  // el IVA se calcula sobre el total SIN recargos (sumarMontosSinRecargo),
  // en vez de calcularse sobre el total ya ajustado con recargos y descuentos
  const totalConIva = total + (sumarMontosSinRecargo(cuotas) * IVA_COMISION);

  return totalConIva;
}

module.exports = { calcularMontoCuota, calcularTotalPrestamo };

// Ejemplo de uso esperado (para verificar manualmente tras la corrección):
//
// const cuotas = [
//   { numero: 1, monto: 150, diasMora: 5 },   // 3+ días de mora -> recargo 10%
//   { numero: 2, monto: 150, diasMora: 0 },
// ];
//
// Monto esperado: (150*1.10) + 150 = 165 + 150 = 315
// Como 315 no supera 1000, no aplica el 5% de descuento adicional
// Total con IVA de comisión esperado: 315 * 1.15 = 362.25
