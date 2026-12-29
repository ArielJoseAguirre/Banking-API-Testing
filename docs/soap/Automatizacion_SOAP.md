# Automatización de Pruebas SOAP

## 1. Información general

| Campo | Detalle |
|---|---|
| Proyecto | Banking-API-Testing |
| Tipo de prueba | Automatización de API SOAP |
| Herramienta | Playwright |
| Lenguaje | TypeScript |
| Protocolo | SOAP 1.1 |
| Método HTTP | POST |
| Servicio | W3Schools Temperature Conversion |
| Operación | CelsiusToFahrenheit |
| Endpoint | https://www.w3schools.com/xml/tempconvert.asmx |
| Archivo de pruebas | `tests/api/soap/temperaturas-soap.spec.ts` |

## 2. Objetivo

Automatizar pruebas funcionales de un servicio web SOAP para verificar la conversión de temperaturas de grados Celsius a Fahrenheit.

Se validan escenarios positivos, valores negativos, números decimales, valores extremos y entradas inválidas.

## 3. Configuración técnica

Las solicitudes se realizan mediante `APIRequestContext` de Playwright.

**Encabezados utilizados:**

- `Content-Type: text/xml; charset=utf-8`
- `SOAPAction: https://www.w3schools.com/xml/CelsiusToFahrenheit`

**Validaciones principales:**

- Código de respuesta HTTP 200.
- Contenido XML de la respuesta.
- Resultado de conversión esperado.
- Respuesta funcional `Error` para entradas inválidas.

## 4. Casos de prueba automatizados

### Casos SOAP-001 a SOAP-010

| ID | Objetivo | Entrada | Resultado esperado |
|---|---|---|---|
| SOAP-001 | Conversión positiva estándar | 25 | 77 °F |
| SOAP-002 | Rechazar texto alfabético | abc | Error |
| SOAP-003 | Validar conversión de cero | 0 | 32 °F |
| SOAP-004 | Validar decimal negativo | -12.5 | 9.5 °F |
| SOAP-005 | Validar decimal positivo | 36.5 | 97.7 °F |
| SOAP-006 | Rechazar valor vacío | Vacío | Error |
| SOAP-007 | Rechazar formato decimal inválido | 25.5.5 | Error |
| SOAP-008 | Rechazar caracteres especiales | @#$ | Error |
| SOAP-009 | Validar temperatura de 100 °C | 100 | 212 °F |
| SOAP-010 | Validar valor negativo extremo | -999999 | -1799966.2 °F |

### Casos SOAP-011 a SOAP-020

| ID | Objetivo | Entrada | Resultado esperado |
|---|---|---|---|
| SOAP-011 | Rechazar parámetro Celsius omitido | Sin parámetro | Error |
| SOAP-012 | Rechazar espacios en blanco | Tres espacios | Error |
| SOAP-013 | Validar decimal con coma | 25,5 | 77.9 °F |
| SOAP-014 | Validar decimal negativo con coma | -25,5 | -13.9 °F |
| SOAP-015 | Validar decimal positivo con signo | +25.5 | 77.9 °F |
| SOAP-016 | Validar decimal con cero inicial | 025.5 | 77.9 °F |
| SOAP-017 | Validar decimal con varios dígitos | 25.5555 | 77.9999 °F |
| SOAP-018 | Validar decimal muy pequeño | 0.001 | 32.0018 °F |
| SOAP-019 | Validar decimal negativo muy pequeño | -0.001 | 31.9982 °F |
| SOAP-020 | Validar cero absoluto | -273.15 | -459.67 °F |

## 5. Ejecución de las pruebas

Comando para ejecutar exclusivamente la suite SOAP:

```bash
npx playwright test tests/api/soap/temperaturas-soap.spec.ts
```

Comando para ejecutar toda la suite del proyecto:

```bash
npx playwright test
```

## 6. Resultado de ejecución

| Indicador | Resultado |
|---|---:|
| Casos SOAP automatizados | 20 |
| Casos aprobados | 20 |
| Casos fallidos | 0 |
| Porcentaje de aprobación | 100 % |

**Resultado:** 20 de 20 pruebas SOAP aprobadas.

La ejecución completa del proyecto también fue satisfactoria: 53 pruebas aprobadas, incluyendo REST y SOAP.

## 7. Conclusión

Se completó satisfactoriamente la automatización de 20 casos de prueba SOAP utilizando Playwright y TypeScript.

Las pruebas permitieron validar respuestas HTTP, contenido XML, conversiones numéricas y comportamiento ante entradas inválidas.

El conjunto de pruebas quedó incorporado al repositorio Banking-API-Testing y publicado en GitHub.

**Repositorio:** https://github.com/ArielJoseAguirre/Banking-API-Testing

**Nota:** Se utilizó un servicio público de demostración con fines educativos y de portfolio. No representa una integración bancaria de producción.