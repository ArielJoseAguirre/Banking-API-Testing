# Banking API Testing

## Descripción

Proyecto de práctica profesional de QA orientado al testing de APIs REST y SOAP, utilizando Playwright y TypeScript.

El objetivo es desarrollar habilidades de testing manual y automatizado de APIs, aplicando técnicas de validación de solicitudes, respuestas, códigos HTTP y estructuras JSON.

## Tecnologías utilizadas

- Node.js
- TypeScript
- Playwright
- Git
- GitHub

## API bajo prueba

JSONPlaceholder (API REST pública de práctica).

https://jsonplaceholder.typicode.com/

## Pruebas automatizadas

Actualmente el proyecto cuenta con 27 escenarios de prueba API REST.

Se trabajan los siguientes conceptos:

- Métodos HTTP: GET, POST, PUT, PATCH y DELETE.
- Códigos de estado HTTP.
- Request Body y Response Body.
- Headers HTTP.
- Query Parameters y Path Parameters.
- Validaciones de estructuras JSON.
- Objetos anidados.
- Filtros y recursos relacionados.
- Validaciones positivas y negativas.

## Ejecución de pruebas

Instalar dependencias:

npm install

Ejecutar las pruebas:

npx playwright test

Abrir el reporte HTML:

npx playwright show-report

## Próximas etapas

- Ampliar cobertura de pruebas REST.
- Incorporar autenticación y tokens.
- Profundizar pruebas negativas.
- Incorporar testing de APIs SOAP.
- Documentar casos y resultados de prueba.

## Autor

Ariel José Aguirre

GitHub: https://github.com/ArielJoseAguirre