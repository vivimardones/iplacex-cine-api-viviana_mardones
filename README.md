IPLACEX Cine API - Viviana Mardones

API REST Express para administración de películas favoritas de empleados de IPLACEX

Descripción:
Esta API permite gestionar películas favoritas asociadas a empleados de IPLACEX. Está desarrollada con Node.js y Express, conectada a MongoDB Atlas, y desplegada en Render como servicio web gratuito.

Estructura del proyecto:
cine-api/
├── src/
│   └── routes/
│       └── peliculas.js
├── server.js
├── package.json
├── .env
├── Dockerfile
├── .gitignore
├── README.txt
├── LICENSE

Tecnologías utilizadas:
- Node.js
- Express.js
- MongoDB Atlas
- Docker
- Render

Despliegue en Render:
- Tipo de servicio: Web Service
- Nombre del servicio: iplacex-cine-api-viviana_mardones
- Región: Frankfurt (EU Central)
- Rama: main
- Comando de build: npm install
- Comando de ejecución: node server.js
- Instancia: gratuita

Configuración de IP en MongoDB Atlas:
Se agregó la IP pública 216.24.60.0/24 al IP Access List del clúster Atlas, con el siguiente comentario:
IP #1 API REST Express en Render

Licencia:
Este proyecto está bajo la licencia Apache 2.0.

Autora:
Viviana Mardones
Estudiante de Analista en Programación - IPLACEX
Actividad 2 - Programación Web Services