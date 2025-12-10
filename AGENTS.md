## Entorno
- Verificar que node, npm y el CLI de Angular (ng) estén disponibles antes de comandos largos; informar o instalar si faltan.
- Evitar dependencias nuevas salvo que sean imprescindibles (por ejemplo librerías de iconos); documentar la alternativa elegida.
- Ajustar rutas relativas tras mover archivos; considerar alias en tsconfig cuando la estructura crezca.
- Priorizar nombres de clases, componentes, métodos y variables en español para mantener consistencia.
 
## Generación y estructura
- Crear el proyecto con "ng new" usando --routing --style=scss --skip-git; si expira, repetir con timeout mayor.
- Mantener la estructura src/app/components, src/app/services y src/app/models desde el inicio.
- Separar modelos y servicios de los componentes para no mezclar datos con vistas.
- No definir modelos en los archivos ts de los componentes, definirlos en un archivo separado.
 
## Formularios y tipos
- Inicializar formularios en el constructor con fb.nonNullable para evitar errores string vs null durante el build.
- Revisar plantillas y sustituir caracteres especiales por equivalentes ASCII cuando no sean necesarios.
 - Utiliza idioma español para todos los componentes, objetos, funciones y controles.
- Evita duplicar código y cuando detectes que debe aplicar el mismo código en diferentes lugares deja ese código en un servicio o en una clases auxiliar.
- Trata de agrupar lógicamente los componentes en un directorio.

## Estilos
- Crea una hoja de estilo única basada en Bootstrap y evita definir estilos dentro de los componente.
- Reescribir styles.scss completo cuando aparezcan artefactos en lugar de editar trozos aislados.
- Siempre que sea posible, reutilizar la estética base de Bootstrap (bordes rectos, radios de 0.25rem, colores `btn-primary`) en botones y controles para evitar discrepancias.
- Las pantallas deben ser responsivas.
- Usa Bootstrap 5 para que las pantallas se adapten a móvil, tablet y escritorio.
- Asegúrate de que los formularios y tablas se ajusten correctamente.
- Evita el scroll horizontal
- Todas las pantallas deben cumplir con las wcag aaa
- Para los íconos utiliza la biblioteca Material Design Icons de Community

## Validación
- Ejecutar npm run build tras cambios relevantes; anotar advertencias de budget y decidir si modificarlas.
- Completar environment.ts y environment.prod.ts con credenciales reales antes de desplegar.
 
## Registro
- Guardar comandos y decisiones clave (por ejemplo eliminación de librerías de iconos) para acelerar migraciones futuras.
 
## Mocks de datos
- Los servicios consumen datos de src/app/services/mock-data.ts; reemplazar gradualmente por llamadas reales manteniendo las mismas firmas asíncronas.
- Durante la migración de ReactJS a Angular no considerar integrar Supabase; crear mocks para los servicios desde el inicio.
- Cuando se conecte un backend, eliminar el archivo de mocks y restaurar configuraciones de entorno según corresponda.
- Build actual: ejecutar npm run build dentro de la carpeta angular; el CLI aún muestra la advertencia "Workspace extension with invalid name () found" si no se modifica angular.json.
- Declarar los directorios de assets tanto en `angular.json` (build y test) como en `styles.scss` para evitar 404 en Karma.
- Al crear formularios reactivos usa `inject(FormBuilder)` o inicializa `FormBuilder` en el constructor antes de definir las propiedades; no accedas a `fb` en líneas de clase sin inicializar.
- Asegura que cada componente tenga sus archivos `.html` y `.scss`; Angular no genera plantillas en blanco como React, y la build falla si faltan.
- Revisa textos visibles y acentos al migrar (por ejemplo `Búsqueda`, `Ítems`, `Número`); mantener las mismas etiquetas que en React evita divergencias de producto.
- No uses `Math` directamente en plantillas: calcula `totalPaginas` en la clase y enlázalo.


## Entorno
- Verificar que node, npm y el CLI de Angular (ng) estén disponibles antes de comandos largos; informar o instalar si faltan.
- Evitar dependencias nuevas salvo que sean imprescindibles (por ejemplo librerías de iconos); documentar la alternativa elegida.
- Ajustar rutas relativas tras mover archivos; considerar alias en tsconfig cuando la estructura crezca.
- Priorizar nombres de clases, componentes, métodos y variables en español para mantener consistencia.
 
## Generación y estructura
- Crear el proyecto con "ng new" usando --routing --style=scss --skip-git; si expira, repetir con timeout mayor.
- Mantener la estructura src/app/components, src/app/services y src/app/models desde el inicio.
- Separar modelos y servicios de los componentes para no mezclar datos con vistas.
- No definir modelos en los archivos ts de los componentes, definirlos en un archivo separado.
 
## Formularios y tipos
- Inicializar formularios en el constructor con fb.nonNullable para evitar errores string vs null durante el build.
- Revisar plantillas y sustituir caracteres especiales por equivalentes ASCII cuando no sean necesarios.
 - Utiliza idioma español para todos los componentes, objetos, funciones y controles.
- Evita duplicar código y cuando detectes que debe aplicar el mismo código en diferentes lugares deja ese código en un servicio o en una clases auxiliar.
- Trata de agrupar lógicamente los componentes en un directorio.

## Estilos
- Crea una hoja de estilo única basada en Bootstrap y evita definir estilos dentro de los componente.
- Reescribir styles.scss completo cuando aparezcan artefactos en lugar de editar trozos aislados.
- Siempre que sea posible, reutilizar la estética base de Bootstrap (bordes rectos, radios de 0.25rem, colores `btn-primary`) en botones y controles para evitar discrepancias.
- Las pantallas deben ser responsivas.
- Usa Bootstrap 5 para que las pantallas se adapten a móvil, tablet y escritorio.
- Asegúrate de que los formularios y tablas se ajusten correctamente.
- Evita el scroll horizontal
- Todas las pantallas deben cumplir con las wcag aaa
- Para los íconos utiliza la biblioteca Material Design Icons de Community

## Validación
- Ejecutar npm run build tras cambios relevantes; anotar advertencias de budget y decidir si modificarlas.
- Completar environment.ts y environment.prod.ts con credenciales reales antes de desplegar.
 
## Registro
- Guardar comandos y decisiones clave (por ejemplo eliminación de librerías de iconos) para acelerar migraciones futuras.
 
## Mocks de datos
- Los servicios consumen datos de src/app/services/mock-data.ts; reemplazar gradualmente por llamadas reales manteniendo las mismas firmas asíncronas.
- Durante la migración de ReactJS a Angular no considerar integrar Supabase; crear mocks para los servicios desde el inicio.
- Cuando se conecte un backend, eliminar el archivo de mocks y restaurar configuraciones de entorno según corresponda.
- Build actual: ejecutar npm run build dentro de la carpeta angular; el CLI aún muestra la advertencia "Workspace extension with invalid name () found" si no se modifica angular.json.
- Declarar los directorios de assets tanto en `angular.json` (build y test) como en `styles.scss` para evitar 404 en Karma.
- Al crear formularios reactivos usa `inject(FormBuilder)` o inicializa `FormBuilder` en el constructor antes de definir las propiedades; no accedas a `fb` en líneas de clase sin inicializar.
- Asegura que cada componente tenga sus archivos `.html` y `.scss`; Angular no genera plantillas en blanco como React, y la build falla si faltan.
- Revisa textos visibles y acentos al migrar (por ejemplo `Búsqueda`, `Ítems`, `Número`); mantener las mismas etiquetas que en React evita divergencias de producto.
- No uses `Math` directamente en plantillas: calcula `totalPaginas` en la clase y enlázalo.

# Instrucciones para los Agentes Codex

-   Ejecuta los tests usando `npm run testCodex --silent` cuando trabajes en la nube (Codex Cloud).
-   Si estás trabajando localmente, ejecuta `npm run test --silent`.
-   Siempre que el usuario pida agregar o modificar código también crea los tests unitarios que chequeen ese código.
-   Cuando se te pida que agregues o mejores los tests, intenta siempre cubrir al menos el 80%, chequeando la salida del resumen de cobertura..
-   Presta especial atención al porcentaje `Branches` del reporte de cobertura e intenta que el mismo esté al menos en el 80%.
-   Analiza siempre el código para detectar componentes que no tenga cobertura y genérale tests para cubrir al menos el 80% de los mismos.
-   Tras cada ejecución de pruebas, revisa la carpeta `coverage/gc-frontend` y, dentro de `lcov-report/index.html`, ordena la tabla por la columna de `Branches` para detectar los archivos con peor porcentaje. Prioriza crear pruebas adicionales para esos archivos hasta que todos superen el 80% de cobertura de ramas y el total del proyecto alcance también ese valor.

## Reglas de estilo

-   Las descripciones de las pruebas (los textos dentro de cada `it`) deben estar escritas en español.
-   Los mensajes de los commits y la descripción del Pull Request también deben estar en español.

## Notas frente a TotalValidator

-   Para validar accesibilidad usa la instalación local de Windows: `C:/Users/pdamo/AppData/Local/TotalValidatorPro/app/CommandLine.bat`.
-   Ejecuta TotalValidator apuntando a `https://gc-frontend-pac-beta.192.168.180.190.nip.io/contratos/<ruta>` para evitar problemas de conexión desde WSL.
-   Guarda los reportes en `total_validator/reports`, copiando `Results/TotalValidator.html` a un archivo por ruta validada.
-   Si TotalValidator falla, revisa el log generado y vuelve a correr la validación tras corregir la causa.
## Notas captura HTML

-   Usa el script `scripts/run-full-cycle.sh` para limpiar capturas previas, generar nuevos HTML, ejecutar Total Validator y crear el resumen automáticamente. Define `GC_BASE_URL` / `GC_LOGIN_USER` / `GC_LOGIN_PASS` si necesitás apuntar a otro entorno.
-   `scripts/capture-html.js` recorre la app en modo headless y guarda los HTML válidos en `total_validator/html_ok` (descartados en `total_validator/html_error`).
-   `scripts/generate-tv-summary.js` construye `total_validator/summary.md` a partir de los reportes estáticos.
-   En PAC Beta (`https://gc-frontend-pac-beta.192.168.180.190.nip.io/contratos`) las credenciales `keycloak/keycloak` funcionan mientras el usuario tenga permisos. Si redirige a otro SSO (`mi-testing.iduruguay.gub.uy`), usa credenciales válidas de ese proveedor.
