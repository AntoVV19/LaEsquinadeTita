## Plan de pruebas y trazabilidad

Ejecución de los 18 casos de prueba (`CP-01` a `CP-18`) sobre el entorno desplegado en **GitHub Pages** (`https://antovv19.github.io/LaEsquinadeTita/`) y validación automatizada en **GitHub Actions** (`ci-cd.yml`). Fecha de ejecución: **11/12/2026**.

| Caso | Requisito / HU | Resultado esperado | Resultado obtenido | Estado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CP-01** | `RF-01` / `HU-09` | Ingresa al panel con credenciales válidas y rechaza claves erróneas. | Autenticación exitosa por rol y bloqueo ante clave incorrecta (11/12/2026). | **Aprobado** | Jira `ATI2026-5` / Anexo 6 |
| **CP-02** | `RF-01` / `HU-09` | Bloquea acceso de rol Mozo a rutas exclusivas de Administrador. | Acceso denegado y redirección a vista de salón (11/12/2026). | **Aprobado** | Jira `ATI2026-5` / Anexo 6 |
| **CP-03** | `RF-02` / `HU-04` | Registra y actualiza productos y precios de la carta. | Plato guardado y listado correctamente en catálogo (11/12/2026). | **Aprobado** | Jira `ATI2026-6` / Anexo 6 |
| **CP-04** | `RF-03` / `HU-04` | Vincula insumos y gramajes por porción validando cantidades `> 0`. | Receta guardada y validación activa ante valores negativos (11/12/2026). | **Aprobado** | Jira `ATI2026-6` / Anexo 6 |
| **CP-05** | `RF-04` / `HU-01` | Registra pedidos asociados a una mesa con estado inicial `Pendiente`. | Pedido guardado en mesa e impide comandas vacías (11/12/2026). | **Aprobado** | Jira `ATI2026-7` / Anexo 6 |
| **CP-06** | `RF-05` / `HU-10` | Actualiza secuencialmente el estado (`Pendiente` → `En preparación` → `Listo` → `Entregado`). | Transiciones reflejadas en tiempo real en salón y caja (11/12/2026). | **Aprobado** | Jira `ATI2026-8` / Anexo 6 |
| **CP-07** | `RF-06` / `HU-02` | Calcula el total exacto de cuenta, registra pago y libera mesa. | Cálculo exacto validado automáticamente en pipeline CI (11/12/2026). | **Aprobado** | GitHub Actions (`ci-cd.yml`) |
| **CP-08** | `RF-07` / `HU-03` | Emite comprobante vinculado a venta cobrada y guarda respuesta SUNAT. | Comprobante registrado con estado `Emitido` (11/12/2026). | **Aprobado** | Jira `ATI2026-10` / Anexo 6 |
| **CP-09** | `RF-07`, `RNF-06` / `HU-03` | Ante rechazo o *timeout* de SUNAT informa error y conserva la venta. | Venta conservada intacta y aviso de reintento mostrado (11/12/2026). | **Aprobado** | Jira `ATI2026-10` / Anexo 6 |
| **CP-10** | `RF-08`, `RNF-04` / `HU-05` | Descuenta automáticamente insumos según receta al confirmar venta. | Descuento exacto y reversión ante fallo validados en CI (11/12/2026). | **Aprobado** | GitHub Actions (`ci-cd.yml`) |
| **CP-11** | `RF-09` / `HU-06` | Incrementa el stock en almacén al registrar compra de insumos. | Saldo actualizado correctamente tras ingreso de mercadería (11/12/2026). | **Aprobado** | Jira `ATI2026-12` / Anexo 6 |
| **CP-12** | `RF-10` / `HU-07` | Muestra alerta visual cuando el stock cae al umbral mínimo. | Alerta destacada activada y despejada tras reposición (11/12/2026). | **Aprobado** | Jira `ATI2026-13` / Anexo 6 |
| **CP-13** | `RF-11` / `HU-08` | Genera reporte consolidado de ventas e inventario por rango de fechas. | Cifras totales y desglose por medio de pago exactos (11/12/2026). | **Aprobado** | Jira `ATI2026-14` / Anexo 6 |
| **CP-14** | `RF-11` / `HU-08` | Muestra aviso informativo sin errores cuando no hay registros en el período. | Mensaje `"Sin movimientos en el período"` mostrado sin fallos (11/12/2026). | **Aprobado** | Jira `ATI2026-14` / Anexo 6 |
| **CP-15** | `RNF-01` / `HU-01` | Interfaz web responsiva en móvil (`375x812 px`) y escritorio. | Vistas adaptadas sin desbordamiento horizontal (11/12/2026). | **Aprobado** | GitHub Pages / Anexo 6 |
| **CP-16** | `RNF-02` / `HU-10` | Tiempo de respuesta inferior a `2.0 s` en consulta y cambio de estado. | Tiempo promedio medido en `0.35 s` (11/12/2026). | **Aprobado** | GitHub Pages / Anexo 6 |
| **CP-17** | `RNF-03` / `HU-09` | Contraseñas almacenadas mediante hash cifrado (nunca texto plano). | Cadenas cifradas verificadas en almacenamiento (11/12/2026). | **Aprobado** | Jira `ATI2026-5` / Anexo 6 |
| **CP-18** | `RNF-05` / `HU-10` | Auditoría con usuario y marca de tiempo en cada cambio de estado. | Historial completo vinculado al pedido registrado (11/12/2026). | **Aprobado** | Jira `ATI2026-8` / Anexo 6 |
