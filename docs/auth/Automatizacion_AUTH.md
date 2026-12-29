# Automatización de Pruebas de Autenticación API

## 1. Información general

| Campo | Detalle |
|---|---|
| Proyecto | Banking-API-Testing |
| Tipo de prueba | Automatización de autenticación API |
| Herramienta | Playwright |
| Lenguaje | TypeScript |
| Servicio | DummyJSON |
| Protocolo | HTTP / REST |
| Formato de intercambio | JSON |
| Archivo de pruebas | `tests/api/auth/login.spec.ts` |

## 2. Objetivo

Automatizar escenarios funcionales de autenticación API para validar el inicio de sesión, la autorización mediante tokens, el rechazo de solicitudes no autenticadas, la expiración de tokens y su renovación.

## 3. Endpoints utilizados

| Endpoint | Método | Descripción |
|---|---|---|
| `/auth/login` | POST | Inicio de sesión y obtención de tokens |
| `/auth/me` | GET | Consulta de información del usuario autenticado |
| `/auth/refresh` | POST | Renovación de tokens |

URL base: `https://dummyjson.com`

## 4. Conceptos técnicos validados

- **Access Token:** token utilizado para acceder a recursos protegidos.
- **Refresh Token:** token utilizado para solicitar la renovación de la autenticación.
- **Bearer Token:** esquema de autorización utilizado en el encabezado HTTP `Authorization`.
- **HTTP 200:** respuesta exitosa.
- **HTTP 401:** solicitud no autorizada.

## 5. Casos de prueba automatizados

| ID | Escenario | Resultado esperado |
|---|---|---|
| AUTH-001 | Login exitoso y obtención de tokens | HTTP 200 y tokens disponibles |
| AUTH-002 | Acceso con token válido | HTTP 200 y datos del usuario |
| AUTH-003 | Acceso sin token | HTTP 401 |
| AUTH-004 | Acceso con token inválido | HTTP 401 |
| AUTH-005 | Acceso con token vencido | HTTP 401 |
| AUTH-006 | Renovación mediante refreshToken | HTTP 200 y nuevos tokens |

## 6. Ejecución

Ejecutar exclusivamente las pruebas de autenticación:

```bash
npx playwright test tests/api/auth/login.spec.ts
```

Ejecutar toda la suite:

```bash
npx playwright test
```

## 7. Resultados

| Indicador | Resultado |
|---|---:|
| Casos automatizados | 6 |
| Casos aprobados | 6 |
| Casos fallidos | 0 |
| Porcentaje PASS | 100 % |

## 8. Conclusión

Se completó satisfactoriamente la automatización de seis escenarios de autenticación API utilizando Playwright y TypeScript.

Las pruebas permitieron validar el inicio de sesión, la autorización mediante tokens, el rechazo de accesos no autorizados, la expiración y la renovación de tokens.

La suite quedó integrada al proyecto Banking-API-Testing y publicada en GitHub.

**Nota:** Se utilizó DummyJSON como servicio público de demostración con fines educativos y de portfolio. No representa una integración bancaria de producción.