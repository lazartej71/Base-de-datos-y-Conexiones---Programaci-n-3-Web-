# Bases de Datos y Conexiones

Trabajo Práctico Integrador — Programación 3
Autor: Jorge Exequiel Lazarte

## De qué se trata

Es un sitio web donde explico cómo los distintos lenguajes de programación se
conectan a una base de datos, qué motores y herramientas se usan, y muestro
ejemplos de código de conexión reales.

Lo dividí en tres secciones:

1. **Lenguajes y conexión a bases de datos.** Cómo se conectan C, C++, C#,
   JavaScript, Java y Python: qué driver usan, cómo es la conexión y un ejemplo.
   También aclaro por qué HTTP es un protocolo (no consulta la base) y por qué
   HTML y CSS no son lenguajes de programación ni se conectan a una base de datos.

2. **Motores, ORMs y herramientas.** Comparo SQL, MySQL, PostgreSQL, MariaDB,
   SQLite, Cassandra, Prisma, HeidiSQL, XAMPP y json-server, con una tabla que los
   clasifica por tipo, modelo de datos, licencia y uso.

3. **Código de conexión.** Ejemplos en C# (ADO.NET y Entity Framework), Node.js
   (con pool de conexiones y consumo de una API), Python (psycopg2 y sqlite3) y
   json-server.

La idea que quise dejar clara es que no hay que mezclar los conceptos: un lenguaje,
un protocolo, un motor y una herramienta no son lo mismo.

## Cómo verlo

No hace falta instalar nada. Se abre el archivo `index.html` directamente en el
navegador (doble clic). Conviene tener internet la primera vez, porque las fuentes,
los iconos y el resaltado del código se cargan desde un CDN.

También se puede abrir con la extensión Live Server de VS Code.

## Probar json-server (sección 3)

Para la tercera sección dejé un `db.json` de ejemplo. Para levantar la API hace
falta tener Node.js instalado:

```bash
npm install -g json-server
json-server --watch db.json --port 3000
```

Queda andando, por ejemplo, en http://localhost:3000/usuarios

## Estructura

```
index.html       Inicio
lenguajes.html   Sección 1 - Lenguajes y conexión a BD
motores.html     Sección 2 - Motores, ORMs y herramientas
codigo.html      Sección 3 - Código de conexión
glosario.html    Glosario de términos
db.json          Datos de ejemplo para json-server
css/styles.css   Estilos
js/main.js       Tema claro/oscuro, menú, copiar código, scroll
```

## Tecnologías

- HTML, CSS y JavaScript, sin frameworks.
- Google Fonts (Space Grotesk, Inter y JetBrains Mono) para la tipografía.
- Devicon para los iconos de los lenguajes.
- Prism.js para el resaltado de los bloques de código.

Todo se carga por CDN, así que el proyecto no tiene dependencias instaladas.

## Fuentes consultadas

Documentación oficial que usé para armar el contenido:

- PostgreSQL — https://www.postgresql.org/docs/
- MySQL — https://dev.mysql.com/doc/
- MariaDB — https://mariadb.com/kb/en/documentation/
- SQLite — https://www.sqlite.org/docs.html
- Cassandra — https://cassandra.apache.org/doc/latest/
- Prisma — https://www.prisma.io/docs
- ADO.NET — https://learn.microsoft.com/dotnet/framework/data/adonet/
- Entity Framework Core — https://learn.microsoft.com/ef/core/
- JDBC — https://docs.oracle.com/javase/tutorial/jdbc/
- Python DB-API (PEP 249) — https://peps.python.org/pep-0249/
- psycopg2 — https://www.psycopg.org/docs/
- json-server — https://github.com/typicode/json-server
- HTTP, HTML y CSS — https://developer.mozilla.org/es/
