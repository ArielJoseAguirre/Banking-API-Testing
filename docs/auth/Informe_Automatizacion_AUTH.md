# Informe Final – Automatización de Pruebas de Autenticación API

## 1. Resumen ejecutivo

Se realizó la automatización de pruebas funcionales de autenticación API utilizando Playwright y TypeScript.

El objetivo fue verificar los mecanismos de inicio de sesión, autorización, validación de tokens, expiración y renovación de credenciales de acceso.

## 2. Alcance

Se ejecutaron seis escenarios automatizados:

- Inicio de sesión exitoso.
- Acceso a recursos protegidos con token válido.
- Rechazo de solicitudes sin token.
- Rechazo de tokens inválidos.
- Rechazo de tokens vencidos.
- Renovación de tokens mediante refreshToken.

## 3. Herramientas y tecnologías

| Tecnología | Utilización |
|---|---|
| Playwright | Automatización de solicitudes API |
| TypeScript | Desarrollo de pruebas |
| REST | Comunicación con los endpoints |
| JSON | Formato de solicitudes y respuestas |
| HTTP | Validación de códigos de respuesta |
| Git y GitHub | Control de versiones |

## 4. Resultados de ejecución

| Indicador | Resultado |
|---|---:|
| Casos ejecutados | 6 |
| Casos aprobados | 6 |
| Casos fallidos | 0 |
| Porcentaje PASS | 100 % |

## 5. Análisis de resultados

Las pruebas permitieron comprobar:

- La autenticación correcta mediante credenciales válidas.
- La obtención de accessToken y refreshToken.
- El acceso a recursos protegidos mediante Bearer Token.
- El rechazo de solicitudes sin autenticación.
- El rechazo de tokens inválidos.
- La expiración efectiva de un token configurado con un minuto de vigencia.
- La renovación de tokens mediante refreshToken.

## 6. Consideraciones y limitaciones

- Se utilizó DummyJSON como servicio público de demostración.
- La disponibilidad depende de un proveedor externo.
- La prueba de expiración requiere una espera aproximada de 65 segundos.
- No se realizaron pruebas especializadas de seguridad, rendimiento o carga.
- Los resultados corresponden a las condiciones de ejecución registradas.

## 7. Resultado general del proyecto

Luego de incorporar la automatización de autenticación, el proyecto alcanzó:

| Suite | Pruebas aprobadas |
|---|---:|
| API REST | 33 |
| API SOAP | 20 |
| Autenticación | 6 |
| **Total** | **58** |

**Resultado global: 58 de 58 pruebas aprobadas.**

## 8. Conclusión final

La automatización de autenticación API se completó satisfactoriamente.

Se validaron escenarios positivos y negativos relacionados con el manejo de credenciales, autorización, expiración y renovación de tokens.

Esta etapa amplía la cobertura funcional del proyecto Banking-API-Testing y demuestra la aplicación práctica de conocimientos de testing de APIs, autenticación, HTTP, JSON, Playwright, TypeScript y Git.

## 9. Repositorio

**Proyecto:** Banking-API-Testing

**GitHub:** https://github.com/ArielJoseAguirre/Banking-API-Testing

**Archivo de pruebas:** `tests/api/auth/login.spec.ts`

**Documentación:** `docs/auth/`