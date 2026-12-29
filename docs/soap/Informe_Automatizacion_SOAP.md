# Informe Final – Automatización de Pruebas SOAP

## 1. Resumen ejecutivo

Se realizó la automatización de pruebas funcionales sobre un servicio web SOAP de conversión de temperaturas, utilizando Playwright y TypeScript.

El objetivo fue validar el comportamiento del servicio ante entradas válidas e inválidas, verificando tanto las respuestas HTTP como el contenido XML devuelto.

## 2. Alcance

Se automatizaron 20 casos de prueba, contemplando:

- Conversiones positivas y negativas.
- Valores enteros y decimales.
- Valores decimales con coma.
- Números con signo positivo y negativo.
- Valores extremos.
- Cero absoluto.
- Parámetros vacíos u omitidos.
- Caracteres especiales.
- Entradas alfabéticas y formatos numéricos inválidos.

## 3. Herramientas y tecnologías

| Tecnología | Utilización |
|---|---|
| Playwright | Automatización de solicitudes API |
| TypeScript | Desarrollo de las pruebas |
| SOAP 1.1 | Protocolo de comunicación |
| XML | Estructura de solicitudes y respuestas |
| Postman | Pruebas manuales previas |
| Git y GitHub | Control de versiones y publicación |

## 4. Resultados de ejecución

### Suite SOAP

| Indicador | Resultado |
|---|---:|
| Total de casos | 20 |
| Aprobados | 20 |
| Fallidos | 0 |
| Porcentaje PASS | 100 % |

### Suite completa del proyecto

| Suite | Casos | PASS |
|---|---:|---:|
| API REST | 33 | 33 |
| API SOAP | 20 | 20 |
| **Total** | **53** | **53** |

<text>**Resultado general: 53 de 53 pruebas aprobadas.**</text>

## 5. Análisis de resultados

La ejecución permitió comprobar:

- La correcta comunicación con el endpoint SOAP.
- El envío de solicitudes HTTP POST.
- La utilización de encabezados SOAPAction y Content-Type.
- La recepción de respuestas HTTP 200.
- La validación del contenido XML.
- La conversión correcta de diferentes valores numéricos.
- El rechazo funcional de entradas inválidas mediante la respuesta `Error`.

Durante la automatización del caso SOAP-017 se detectó que el servicio devolvía `77.9999` y no `78`, como se había supuesto inicialmente. Se corrigió la expectativa del test para que coincidiera con la respuesta real del servicio.

## 6. Limitaciones

- Se utilizó un servicio público de demostración.
- La disponibilidad del servicio depende de un proveedor externo.
- Las pruebas se enfocaron en el comportamiento funcional.
- No se realizaron pruebas de carga, rendimiento ni seguridad especializada.
- Los resultados corresponden al entorno y momento de ejecución registrados.

## 7. Conclusión final

La automatización SOAP se completó satisfactoriamente, con 20 casos aprobados y sin fallos en la ejecución final.

La suite completa del proyecto Banking-API-Testing alcanzó 53 pruebas aprobadas, integrando escenarios REST y SOAP.

Este trabajo demuestra la aplicación práctica de conocimientos de testing funcional, automatización de APIs, protocolos HTTP y SOAP, validación de respuestas XML, TypeScript, Playwright y control de versiones con Git.

## 8. Repositorio

**Proyecto:** Banking-API-Testing

**GitHub:** https://github.com/ArielJoseAguirre/Banking-API-Testing

**Archivo de automatización:** `tests/api/soap/temperaturas-soap.spec.ts`

**Documentación:** `docs/soap/`