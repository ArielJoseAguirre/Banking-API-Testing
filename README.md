# Banking API Testing

## Descripción

Proyecto de práctica profesional de QA orientado al testing manual y automatizado de APIs REST y SOAP, utilizando Playwright y TypeScript.

El objetivo es desarrollar habilidades de testing de APIs, aplicando técnicas de validación de solicitudes, respuestas HTTP, autenticación, manejo de tokens y estructuras JSON.

## Tecnologías utilizadas

- Node.js
- TypeScript
- Playwright
- Postman
- Git
- GitHub

## APIs bajo prueba

### JSONPlaceholder

API REST pública utilizada para practicar operaciones HTTP y validaciones de recursos.

https://jsonplaceholder.typicode.com/

### DummyJSON

API REST utilizada para practicar y automatizar escenarios de autenticación.

https://dummyjson.com/

## Pruebas automatizadas

Actualmente el proyecto cuenta con **33 escenarios de prueba automatizados**.

### 1. Pruebas API REST — JSONPlaceholder

27 escenarios de prueba que trabajan los siguientes conceptos:

- Métodos HTTP: GET, POST, PUT, PATCH y DELETE.
- Códigos de estado HTTP.
- Request Body y Response Body.
- Headers HTTP.
- Query Parameters y Path Parameters.
- Validaciones de estructuras JSON.
- Objetos anidados.
- Filtros y recursos relacionados.
- Validaciones positivas y negativas.

### 2. Pruebas de autenticación — DummyJSON

6 escenarios de prueba automatizados:

| ID | Escenario |
|---|---|
| AUTH-001 | Login con credenciales válidas |
| AUTH-002 | Consultar perfil con token válido |
| AUTH-003 | Acceder al perfil sin autenticación |
| AUTH-004 | Acceder al perfil con token inválido |
| AUTH-005 | Acceder al perfil con token vencido |
| AUTH-006 | Renovar tokens mediante refreshToken |

Conceptos trabajados:

- Autenticación mediante JWT.
- Access Token y Refresh Token.
- Bearer Token.
- Headers de autorización.
- Respuestas HTTP 200 y 401.
- Validaciones de acceso autorizado y no autorizado.
- Renovación de tokens.
- Encadenamiento de solicitudes HTTP.

## Resultados de ejecución

Última ejecución completa de Playwright:

- Total de pruebas: 33.
- Aprobadas: 33.
- Fallidas: 0.
- Resultado: 100 % PASS.

## Documentación

Los casos de prueba manuales de autenticación se encuentran documentados en:

`docs/Casos_de_Prueba_Autenticacion.md`

## Ejecución de pruebas

Instalar dependencias:

```bash
npm install
```

Ejecutar todas las pruebas:

```bash
npx playwright test
```

Ejecutar únicamente las pruebas de autenticación:

```bash
npx playwright test tests/api/auth
```

Abrir el reporte HTML:

```bash
npx playwright show-report
```

## Próximas etapas

- Ampliar la cobertura de pruebas API REST.
- Profundizar las pruebas negativas.
- Incorporar testing de APIs SOAP.
- Continuar mejorando la automatización con Playwright y TypeScript.
- Ampliar la documentación y los reportes de QA.

## Autor

Ariel José Aguirre

GitHub: https://github.com/ArielJoseAguirre
