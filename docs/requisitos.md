# Requisitos e historias

## Requisitos funcionales
| ID | Requisito | Prioridad |
|---|---|---|
| RF-01 | Autenticar usuarios y restringir funciones según rol | Alta |
| RF-02 | Crear, modificar o desactivar productos | Alta |
| RF-03 | Definir ingredientes, cantidades y unidades de recetas | Alta |
| RF-04 | Abrir mesa y registrar productos y cantidades | Alta |
| RF-05 | Consultar y actualizar estados de pedido con permiso | Media |
| RF-06 | Calcular total y registrar pago y medio de pago | Alta |
| RF-07 | Solicitar comprobante al proveedor y guardar respuesta | Alta |
| RF-08 | Descontar inventario por receta al confirmar venta, una sola vez | Alta |
| RF-09 | Registrar compras y movimientos de ingreso | Media |
| RF-10 | Consultar ventas e inventario por periodo | Media |
| RF-11 | Señalar insumos iguales o inferiores al stock mínimo | Media |

## Requisitos no funcionales
| ID | Categoría | Requisito | Verificación prevista |
|---|---|---|---|
| RNF-01 | Seguridad | Contraseñas protegidas con algoritmo hash | Revisar almacenamiento |
| RNF-02 | Seguridad | Cada rol accede solo a sus funciones | Pruebas de acceso |
| RNF-03 | Rendimiento | Pedido y cuenta responden en <= 3 s en red local | Cronometrar cinco veces |
| RNF-04 | Usabilidad | Mozo registra pedido sin ayuda tras capacitación de 30 min | Observación |
| RNF-05 | Fiabilidad | Si falla proveedor, venta se conserva y comprobante queda pendiente | Simular indisponibilidad |
| RNF-06 | Respaldo | Copia diaria de BD y restauración comprobable | Restaurar copia |
| RNF-07 | Compatibilidad | Versiones recientes de Chrome y Edge | Prueba en ambos |

## Historias y criterios
Usa `jira/jira_epicas_historias.csv` como base de HU-01 a HU-10. El estado inicial es pendiente; valida con la dueña las reglas abiertas (pagos parciales, stock insuficiente, unidades de compra y recetas).
