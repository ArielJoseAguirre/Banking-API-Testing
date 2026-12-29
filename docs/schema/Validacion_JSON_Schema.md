# Validación de esquemas JSON con AJV

## 1. Información general

- **Proyecto:** Banking API Testing
- **Módulo:** Validación de esquemas JSON
- **Identificador:** SCHEMA
- **Herramientas:** Playwright, TypeScript y AJV
- **API utilizada:** JSONPlaceholder
- **Endpoint:** `https://jsonplaceholder.typicode.com/users/1`

## 2. Objetivo

Validar que las respuestas JSON de la API respeten la estructura, los campos obligatorios y los tipos de datos definidos en un esquema JSON.

También comprobar que el sistema detecte respuestas inválidas y propiedades no permitidas.

## 3. Tecnologías utilizadas

- **Playwright:** ejecución de pruebas automatizadas.
- **TypeScript:** desarrollo de los casos de prueba.
- **AJV:** validación de respuestas contra esquemas JSON.
- **JSON Schema Draft-07:** definición de la estructura esperada.

## 4. Casos de prueba ejecutados

| ID | Descripción | Resultado |
|---|---|---|
| SCHEMA-001 | Validar estructura JSON del usuario 1 | PASS |
| SCHEMA-002 | Validar estructura JSON del usuario 2 | PASS |
| SCHEMA-003 | Rechazar usuario sin campo obligatorio | PASS |
| SCHEMA-004 | Rechazar usuario con ID de tipo incorrecto | PASS |
| SCHEMA-005 | Rechazar propiedades adicionales | PASS |

## 5. Reglas de validación

El esquema `usuario.schema.json` establece:

- Tipo principal de respuesta: objeto.
- Campos obligatorios: id, name, username, email, address, phone, website y company.
- El campo `id` debe ser un número entero.
- Los campos de texto deben ser cadenas.
- Los campos `address` y `company` deben ser objetos.
- No se permiten propiedades adicionales.

## 6. Resultado de ejecución

- Total de pruebas de esquemas: 5.
- Pruebas aprobadas: 5.
- Pruebas fallidas: 0.
- Porcentaje de aprobación: 100%.

La suite completa del proyecto ejecutó 63 pruebas, todas aprobadas.

## 7. Archivos del módulo

- `schemas/usuario.schema.json`
- `tests/api/usuarios-schema.spec.ts`

## 8. Conclusión

Se implementó correctamente la validación automatizada de respuestas JSON mediante AJV y Playwright.

Las pruebas verifican tanto respuestas válidas como estructuras incorrectas, incluyendo ausencia de campos obligatorios, tipos de datos incompatibles y propiedades adicionales.

Esta implementación permite mejorar la cobertura de las pruebas de API mediante validaciones estructurales y de contrato.