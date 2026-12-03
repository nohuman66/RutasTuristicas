Rutas Turísticas

Evaluación 5 Final – Técnicas de Programación
Elaborado por Santiago Castaño Osorio

Aplicación web para gestionar rutas turísticas. Tiene una API, JPA y PostgreSQL, y un cliente web hecho con HTML que muestra las paradas de cada ruta en un mapa.


Cómo ejecutarlo

Crear la base de datos rutasturisticas y ejecutar en ella bd/DDL_RutasTuristicas.sql y luego bd/DML_RutasTuristicas.sql.

Ajustar usuario y contraseña de PostgreSQL en api/src/main/resources/application.properties.

Desde la carpeta api, ejecutar mvnw spring-boot:run (en Windows: .\mvnw.cmd spring-boot:run). La API queda en http://localhost:8080 y Swagger en http://localhost:8080/swagger-ui/index.html.

Abrir web/RutasTuristicas.html con un servidor local (por ejemplo, la extensión Live Server de VS Code). Si se abre con doble clic, el fondo del mapa no se muestra porque OpenStreetMap lo bloquea.