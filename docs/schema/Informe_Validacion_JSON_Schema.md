# Informe de resultados – Validación JSON Schema

## 1. Resumen ejecutivo

Se implementó un módulo de validación de esquemas JSON utilizando AJV, TypeScript y Playwright dentro del proyecto Banking API Testing.

El objetivo fue comprobar la integridad estructural de las respuestas de una API REST y detectar datos que no cumplan con las reglas definidas.

**Resultado:** 5 de 5 pruebas aprobadas.

## 2. Alcance de las pruebas

Se realizaron validaciones sobre respuestas de JSONPlaceholder:

- Validación de respuestas JSON correctas.
- Comprobación de campos obligatorios.
- Verificación de tipos de datos.
- Detección de propiedades adicionales.
- Rechazo de estructuras que incumplen el esquema.

## 3. Resultados obtenidos

| Identificador | Resultado |
|---|---|
| SCHEMA-001 | PASS |
| SCHEMA-002 | PASS |
| SCHEMA-003 | PASS |
| SCHEMA-004 | PASS |
| SCHEMA-005 | PASS |

**Estadísticas:**

- Total ejecutado: 5.
- Aprobadas: 5.
- Fallidas: 0.
- Porcentaje de aprobación: 100%.

## 4. Análisis

Las pruebas confirmaron que AJV identifica correctamente las respuestas que cumplen con el esquema y rechaza aquellas que presentan inconsistencias.

Se verificaron tres condiciones negativas principales:

1. Ausencia de un campo obligatorio (`company`).
2. Tipo de dato incorrecto en el identificador (`id`).
3. Presencia de una propiedad no definida (`password`).

Los resultados demuestran que la validación estructural funciona correctamente para los escenarios implementados.

## 5. Resultado de la suite general

Luego de incorporar este módulo, se ejecutó la suite completa del proyecto.

| Módulo | Pruebas aprobadas |
|---|---:|
| API REST | 33 |
| API SOAP | 20 |
| Autenticación API | 6 |
| JSON Schema | 5 |
| **Total** | **63** |

Resultado general: **63 PASS / 0 FAIL**.

## 6. Limitaciones

- Se utilizó JSONPlaceholder, un servicio público de demostración.
- La validación se realizó sobre el recurso de usuarios.
- No se realizaron pruebas de rendimiento ni de seguridad especializada.
- La cobertura de esquemas todavía no incluye todos los recursos de la API.

## 7. Conclusión

La etapa de validación JSON Schema finalizó satisfactoriamente.

La incorporación de AJV permite verificar automáticamente la estructura y los tipos de datos de las respuestas de API, complementando las validaciones funcionales y de autenticación existentes.

Esta implementación fortalece el portfolio técnico de QA API Testing y demuestra conocimientos de validación de contratos, pruebas positivas y negativas y automatización con Playwright y TypeScript.

## 8. Repositorio

GitHub: https://github.com/ArielJoseAguirre/Banking-API-Testing

Documentación técnica: `docs/schema/Validacion_JSON_Schema.md`