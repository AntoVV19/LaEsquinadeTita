# Paquete Jira y GitHub — La Esquina de Tita

Este paquete se preparó a partir del borrador del informe. Refleja el estado que allí se declara: funcionalidades planificadas, Jira aún por configurar y CI/CD aún no implementado. Cambia el estado solo cuando tengas evidencia real.

## Importar a Jira
1. Crea un proyecto de Jira para el sistema.
2. En la importación CSV, selecciona `jira/jira_epicas_historias.csv`.
3. Mapea `Issue Type`, `Summary`, `Description`, `Priority`, `Labels`; mapea `Epic Name` y `Epic Link` si tu instancia los ofrece. La importación de relaciones padre/épica varía según la configuración de Jira; revisa la vista previa y ajusta los enlaces después de importar.
4. Los casos de prueba de `jira/casos_de_prueba.csv` son una matriz para importar o copiar como tickets, según los tipos de issue habilitados en tu Jira. No declares ejecución: todos empiezan Pendiente.
5. Configura las columnas del tablero: Pendiente, En proceso, En revisión y Terminado. Agrega estimaciones/fechas reales si el curso las solicita.

## Usar en GitHub
Copia la carpeta `github/` al repositorio, completa el README con las tecnologías y pasos reales, y conserva las plantillas en `docs/`. No publiques secretos ni datos de clientes. El workflow de ejemplo está comentado y no ejecuta pruebas hasta que lo configures para el proyecto.

## Evidencias
Captura el backlog, criterios, tablero, commits/PR y ejecuciones reales de pruebas o Actions. Guarda enlaces o capturas en `docs/registro-evidencias.md`. Si algo sigue pendiente, déjalo explícito así.
