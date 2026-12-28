# Casos de Prueba – Autenticación API REST

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | Banking API Testing |
| Módulo | Autenticación API REST |
| API bajo prueba | DummyJSON |
| Tipo de pruebas | Pruebas funcionales manuales |
| Herramienta | Postman |
| Protocolo | HTTP / HTTPS |
| Formato de intercambio | JSON |
| Responsable de QA | Ariel José Aguirre |

## 2. Objetivo

Validar el funcionamiento del mecanismo de autenticación de la API REST, verificando el inicio de sesión, el acceso a recursos protegidos, el comportamiento ante credenciales inválidas o expiradas y la renovación de tokens.

## 3. Alcance

Se contemplan los siguientes escenarios:

- Inicio de sesión con credenciales válidas.
- Consulta del perfil mediante un token válido.
- Acceso a recursos protegidos sin autenticación.
- Acceso utilizando un token inválido.
- Acceso utilizando un token expirado.
- Renovación de credenciales mediante refreshToken.

## 4. Ambiente de pruebas

| Elemento | Configuración |
|---|---|
| Entorno | API pública de pruebas |
| URL base | https://dummyjson.com |
| Herramienta de ejecución | Postman |
| Método de intercambio | HTTP REST |
| Autenticación | Bearer Token / JWT |
| Formato de respuesta | JSON |

## 5. Casos de prueba

Los resultados individuales de AUTH-001 a AUTH-006 se documentarán en las siguientes secciones.

## 6. Detalle de casos de prueba

### AUTH-001 — Login con credenciales válidas

| Campo | Descripción |
|---|---|
| ID | AUTH-001 |
| Escenario | Inicio de sesión con credenciales válidas |
| Método HTTP | POST |
| Endpoint | `/auth/login` |
| Resultado esperado | HTTP 200 OK |
| Resultado obtenido | HTTP 200 OK |
| Estado | PASS |

**Precondiciones:**
- Disponer de credenciales válidas de un usuario registrado en DummyJSON.

**Procedimiento:**
1. Enviar una solicitud POST al endpoint `/auth/login`.
2. Ingresar las credenciales válidas en el Body JSON.
3. Ejecutar la solicitud.
4. Verificar el código HTTP y el contenido de la respuesta.

**Resultado esperado:**
- El servidor acepta las credenciales.
- Se devuelve HTTP 200 OK.
- La respuesta contiene `accessToken` y `refreshToken`.

**Resultado obtenido:**
La autenticación se realizó correctamente y se recibieron ambos tokens.

---

### AUTH-002 — Consultar perfil con token válido

| Campo | Descripción |
|---|---|
| ID | AUTH-002 |
| Escenario | Consulta del perfil autenticado |
| Método HTTP | GET |
| Endpoint | `/auth/me` |
| Resultado esperado | HTTP 200 OK |
| Resultado obtenido | HTTP 200 OK |
| Estado | PASS |

**Precondiciones:**
- Haber realizado correctamente el login.
- Disponer de un accessToken válido.

**Procedimiento:**
1. Enviar una solicitud GET al endpoint `/auth/me`.
2. Configurar Authorization con tipo Bearer Token.
3. Incorporar el accessToken obtenido durante el login.
4. Ejecutar la solicitud.
5. Verificar el código HTTP y los datos del usuario.

**Resultado esperado:**
- El servidor reconoce el token.
- Se devuelve HTTP 200 OK.
- Se visualizan los datos del usuario autenticado.

**Resultado obtenido:**
La API permitió consultar correctamente el perfil y devolvió los datos del usuario.

### AUTH-003 — Acceder sin token ni cookie

| Campo | Descripción |
|---|---|
| ID | AUTH-003 |
| Escenario | Acceso a recurso protegido sin autenticación |
| Método HTTP | GET |
| Endpoint | `/auth/me` |
| Resultado esperado | HTTP 401 Unauthorized |
| Resultado obtenido | HTTP 401 Unauthorized |
| Estado | PASS |

**Precondiciones:**
- No disponer de una sesión autenticada.
- No enviar token ni cookie de autenticación.

**Procedimiento:**
1. Enviar una solicitud GET al endpoint `/auth/me`.
2. No configurar credenciales en Authorization.
3. Verificar que no se envíen cookies de autenticación.
4. Ejecutar la solicitud.

**Resultado esperado:**
- El servidor rechaza el acceso.
- Se devuelve HTTP 401 Unauthorized.

**Resultado obtenido:**
La API rechazó correctamente la solicitud al no encontrar credenciales de autenticación.

---

### AUTH-004 — Acceder con token inválido

| Campo | Descripción |
|---|---|
| ID | AUTH-004 |
| Escenario | Acceso utilizando un token inválido |
| Método HTTP | GET |
| Endpoint | `/auth/me` |
| Resultado esperado | HTTP 401 Unauthorized |
| Resultado obtenido | HTTP 401 Unauthorized |
| Estado | PASS |

**Precondiciones:**
- Disponer de acceso al endpoint protegido.
- Utilizar un token inválido o manipulado.

**Procedimiento:**
1. Enviar una solicitud GET al endpoint `/auth/me`.
2. Configurar Authorization con tipo Bearer Token.
3. Introducir un token inválido.
4. Ejecutar la solicitud.
5. Verificar el código HTTP de respuesta.

**Resultado esperado:**
- El servidor rechaza el token inválido.
- Se devuelve HTTP 401 Unauthorized.

**Resultado obtenido:**
La API rechazó correctamente el token inválido y no permitió acceder al recurso protegido.

### AUTH-005 — Acceder con token vencido

| Campo | Descripción |
|---|---|
| ID | AUTH-005 |
| Escenario | Acceso utilizando un token expirado |
| Método HTTP | GET |
| Endpoint | `/auth/me` |
| Resultado esperado | HTTP 401 Unauthorized |
| Resultado obtenido | HTTP 401 Unauthorized |
| Estado | PASS |

**Precondiciones:**
- Disponer de un token cuya fecha de expiración haya sido superada.

**Procedimiento:**
1. Configurar una solicitud GET al endpoint `/auth/me`.
2. Seleccionar Authorization con tipo Bearer Token.
3. Incorporar el token expirado.
4. Ejecutar la solicitud.
5. Verificar el código HTTP y el mensaje de respuesta.

**Resultado esperado:**
- El servidor rechaza el token expirado.
- Se devuelve HTTP 401 Unauthorized.

**Resultado obtenido:**
La API rechazó el token expirado y devolvió el mensaje `Token Expired!`.

---

### AUTH-006 — Renovación de token mediante refreshToken

| Campo | Descripción |
|---|---|
| ID | AUTH-006 |
| Escenario | Renovación de credenciales mediante refreshToken |
| Método HTTP | POST |
| Endpoint | `/auth/refresh` |
| Resultado esperado | HTTP 200 OK |
| Resultado obtenido | HTTP 200 OK |
| Estado | PASS |

**Precondiciones:**
- Haber realizado correctamente el login.
- Disponer de un refreshToken válido.

**Procedimiento:**
1. Enviar una solicitud POST al endpoint `/auth/refresh`.
2. Configurar el Body en formato JSON.
3. Incorporar el refreshToken válido.
4. Configurar `expiresInMins` con valor 30.
5. Ejecutar la solicitud.
6. Verificar que la respuesta contenga `accessToken` y `refreshToken`.
7. Enviar una solicitud GET a `/auth/me`.
8. Utilizar el nuevo accessToken mediante Bearer Token.
9. Verificar el acceso al perfil del usuario.

**Resultado esperado:**
- El servidor acepta la solicitud de renovación.
- Se devuelve HTTP 200 OK.
- Se reciben los nuevos tokens.
- El nuevo accessToken permite acceder al perfil autenticado.

**Resultado obtenido:**
La renovación se realizó correctamente. La API devolvió ambos tokens y permitió consultar el perfil del usuario utilizando el nuevo accessToken.