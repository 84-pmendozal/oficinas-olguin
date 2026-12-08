# Oficinas Olguín — v1.0.0

Aplicación independiente de Oficinas VPPP. Publicación manual por GitHub + Cloudflare Workers, con Supabase existente gestion-espacios-vppp.

## Antes de publicar
La base de datos ya debe tener los scripts 01 y 02 ejecutados y la carga 03 corregida con COM-11. No volver a ejecutar la instalación ni la carga de espacios.
En Exposed schemas debe estar olguin_comunal. No exponer olguin_privado.
El administrador inicial es pmendozal@antamina.com, con su contraseña existente de Supabase Auth. Los otros administradores de VPPP no obtienen acceso automático a Olguín.

## Publicación
1. Crear otro repositorio, por ejemplo oficinas-olguin, separado de asignacion-oficinas-vppp.
2. Subir el CONTENIDO de esta carpeta al repositorio, incluyendo js/, assets/ y .assetsignore. index.html debe quedar en la raíz. No subir solamente el ZIP.
3. Conectar el nuevo repositorio a otra aplicación de Cloudflare Workers. Rama de producción: main. Directorio raíz: /. Comando de compilación vacío.
4. Comando de implementación:

   npx wrangler deploy --assets . --name oficinas-olguin --compatibility-date 2026-12-08

5. Mantener .assetsignore en la raíz: excluye Git, pruebas y documentación de los archivos públicos.
6. Habilitar la dirección workers.dev en Dominios y rutas si aparece deshabilitada. Cloudflare mostrará la URL definitiva; no hay una URL pública nueva hasta publicar.
7. Abrir la URL, ingresar y revisar los 71 asientos del piso 11 y 18 estacionamientos. Recargar con Ctrl + F5 después de futuras actualizaciones.

No requiere variables de compilación: js/config.js contiene únicamente URL y clave publicable. Nunca colocar service_role ni contraseñas en los archivos.

## Páginas
- index.html: login.
- reservas.html: piso y fecha de disponibilidad, filtro Todos / Disponibles / Reservados / Bloqueados, plano y tarjetas de estacionamiento, detalle por piso/día.
- configuracion.html: empleados, pisos, asientos y estacionamientos, con acciones de editar/eliminar mediante iconos.
- historial.html: filtros, paginación de 15 registros, detalle, auditoría, modificación de fechas y cancelación.

## Comportamiento
- Misma imagen del piso 11 y posiciones anteriores. Códigos completos COM-11-001…COM-11-071; el marcador muestra 001…071 por espacio. El popup y el historial muestran el código completo.
- Cada piso puede tener imagen propia; para imágenes nuevas configurar una ruta HTTPS accesible o incorporar el archivo en assets/ y republicar. Indicar ancho/alto originales y coordenadas X/Y en píxeles. Los espacios sin coordenadas aparecen debajo del plano.
- Para nuevos pisos usar nombres como Olguín - Piso 12 y códigos COM-12-001. Los códigos de estacionamiento son libres y se ingresan individualmente; el total corresponde a los espacios activos configurados.
- Una reserva corresponde a un empleado y un espacio; inicio/fin incluidos, incluso un solo día. El servidor impide cruces por espacio y por empleado/tipo.
- Búsqueda por vendor o nombre sin distinguir acentos. Formato conjunto vendor - Apellidos y Nombre. Alta rápida con solo esos dos campos.
- Calendario único lunes-domingo para disponibilidad y selección de inicio/fin; se pueden escribir fechas dd/mm/aaaa. No registrar inicio anterior a hoy (Lima).
- Las reservas que comenzaron antes de hoy no se editan, pero pueden cancelarse. Cancelar libera el periodo completo y conserva auditoría; no modifica la fecha final.
- Bloqueo desde el popup con motivo obligatorio. Primero deben cancelarse reservas vigentes/futuras del espacio. El bloqueo dura hasta levantarlo.
- Tarjetas de estacionamiento sin nombres ni fechas, con código y estado; empleados y periodos en detalle/popup. Sin tooltip adicional.
- Modal Procesando... para consultas/guardados. Confirmación para cerrar sesión. Cierre por 10 minutos de inactividad, aviso a los 8. Este control es del navegador, no modifica la caducidad del servidor.
- Al cambiar Mostrar, solo quedan visibles los marcadores correspondientes. La imagen base sigue visible.
- Reservas, empleados, pisos, bloqueos y permisos se consultan exclusivamente en olguin_comunal. Claves de sesión locales independientes de la app VPPP.

## Verificación
Pruebas automáticas: npm test (Node, sin dependencias ni instalación necesaria).
Se validaron funciones de fechas, cruces, estados, búsqueda, formularios, modal de procesamiento e inactividad.
Se revisaron login, reserva/cancelación, alta rápida de empleado, estacionamientos, configuración, historial y confirmación de salida en una copia de prueba con API simulada, aislada de producción. La API simulada NO está incluida en esta carpeta ni en el ZIP.
No se inició sesión en el Supabase real desde esta entrega: verificar al publicar con tu cuenta. Las reglas SQL ya se validaron mediante los scripts anteriores.

## Prueba sugerida al publicar
Ingresar, abrir un asiento disponible, buscar un empleado, reservar un día futuro y verificarlo en el panel y en Historial. Probar otro asiento del mismo empleado en la misma fecha: debe rechazarse. Cancelar la reserva de prueba desde su confirmación. Probar un estacionamiento, bloqueo y levantamiento, y finalmente Cerrar sesión / Cancelar.
