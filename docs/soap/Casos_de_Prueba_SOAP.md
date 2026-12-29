# Casos de Prueba – Testing Manual SOAP

## 1. Información general

| Campo | Detalle |
|---|---|
| Proyecto | Banking API Testing |
| Tipo de testing | Pruebas manuales de API SOAP |
| Herramienta | Postman |
| Servicio | W3Schools Temperature Conversion |
| Operación | CelsiusToFahrenheit |
| Método HTTP | POST |
| Protocolo | SOAP 1.1 |
| Fecha de ejecución | 29/12/2026 |
| Estado | Finalizado |

## 2. Objetivo

Verificar el comportamiento funcional de un servicio SOAP encargado de convertir temperaturas de grados Celsius a grados Fahrenheit.

Se realizaron pruebas positivas y negativas para comprobar el procesamiento de valores numéricos, valores extremos, formatos decimales, parámetros vacíos y datos inválidos.

## 3. Configuración de la solicitud

**Endpoint:**

`https://www.w3schools.com/xml/tempconvert.asmx`

**SOAPAction:**

`https://www.w3schools.com/xml/CelsiusToFahrenheit`

**Headers:**

| Header | Valor |
|---|---|
| Content-Type | text/xml; charset=utf-8 |
| SOAPAction | https://www.w3schools.com/xml/CelsiusToFahrenheit |

**Operación utilizada:** `CelsiusToFahrenheit`

## 4. Casos de prueba ejecutados

| ID | Escenario | Entrada | Resultado obtenido | Estado |
|---|---|---|---|---|
| SOAP-001 | Conversión positiva | 25 | 77 | PASS |
| SOAP-002 | Dato no numérico | abc | Error | PASS |
| SOAP-003 | Temperatura negativa | -10 | 14 | PASS |
| SOAP-004 | Número decimal | 36.5 | 97.7 | PASS |
| SOAP-005 | Valor cero | 0 | 32 | PASS |
| SOAP-006 | Temperatura elevada | 100 | 212 | PASS |
| SOAP-007 | Campo vacío | Vacío | Error | PASS |
| SOAP-008 | Parámetro omitido | Sin campo Celsius | Error | PASS |
| SOAP-009 | Valor positivo extremo | 999999 | 1800030.2 | PASS |
| SOAP-010 | Valor negativo extremo | -999999 | -1799966.2 | PASS |
| SOAP-011 | Formato numérico inválido | 25.5.5 | Error | PASS |
| SOAP-012 | Espacios alrededor del número | 25 con espacios | 77 | PASS |
| SOAP-013 | Número entero positivo | 10 | 50 | PASS |
| SOAP-014 | Decimal negativo | -12.5 | 9.5 | PASS |
| SOAP-015 | Decimal cercano a cero | 0.1 | 32.18 | PASS |
| SOAP-016 | Decimal muy pequeño | 0.01 | 32.018 | PASS |
| SOAP-017 | Signo positivo explícito | +25 | 77 | PASS |
| SOAP-018 | Separador decimal con coma | 25,5 | 77.9 | PASS |
| SOAP-019 | Caracteres especiales | @#$ | Error | PASS |
| SOAP-020 | Solo espacios en blanco | Espacios | Error | PASS |

## 5. Resumen de resultados

| Métrica | Resultado |
|---|---:|
| Casos ejecutados | 20 |
| Casos PASS | 20 |
| Casos FAIL | 0 |
| Porcentaje de aprobación | 100% |

## 6. Validaciones realizadas

Durante la ejecución se verificaron los siguientes comportamientos:

- Conversión correcta de temperaturas positivas y negativas.
- Procesamiento de números enteros y decimales.
- Conversión del valor cero.
- Procesamiento de valores numéricos extremos.
- Aceptación de espacios alrededor de un número.
- Aceptación del signo positivo explícito.
- Procesamiento de valores decimales con coma.
- Rechazo de entradas no numéricas.
- Rechazo de parámetros vacíos u omitidos.
- Rechazo de caracteres especiales y formatos numéricos inválidos.

## 7. Observaciones técnicas

Todas las solicitudes ejecutadas devolvieron HTTP 200 OK.

Sin embargo, se comprobó que un código HTTP 200 no garantiza por sí solo que la operación haya sido exitosa.

En los escenarios negativos, el servicio devolvió:

`<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>`

Por este motivo, se verificó tanto el código de estado HTTP como el contenido de la respuesta XML.

También se comprobó que el servicio acepta la coma como separador decimal y los espacios alrededor de los valores numéricos.

## 8. Conclusión

Se completaron satisfactoriamente 20 casos de prueba manuales sobre el servicio SOAP CelsiusToFahrenheit utilizando Postman.

El servicio respondió correctamente a los escenarios positivos y rechazó los datos inválidos de acuerdo con los resultados esperados.

La ejecución permitió practicar el envío de solicitudes SOAP 1.1, configuración de headers, validación de respuestas XML, códigos HTTP y pruebas funcionales negativas.

**Resultado final: 20 casos PASS – 0 casos FAIL.**

---

*Nota: Las pruebas se realizaron sobre un servicio público de demostración de W3Schools. Los resultados corresponden al comportamiento observado durante esta ejecución y no representan una certificación de un servicio bancario de producción.*