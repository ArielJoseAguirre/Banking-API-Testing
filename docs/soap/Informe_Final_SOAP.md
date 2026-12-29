# Informe Final – Testing Manual SOAP

## 1. Resumen ejecutivo

Se realizó una etapa de pruebas funcionales manuales sobre un servicio web SOAP utilizando Postman.

El objetivo fue evaluar el comportamiento de la operación `CelsiusToFahrenheit`, verificando conversiones numéricas, tratamiento de datos inválidos y respuestas del servicio.

La ejecución comprendió 20 casos de prueba, con resultados satisfactorios en todos los escenarios evaluados.

## 2. Alcance de las pruebas

Se incluyeron las siguientes validaciones:

- Conversión de temperaturas positivas y negativas.
- Conversión de valores enteros y decimales.
- Procesamiento de cero y valores cercanos a cero.
- Pruebas con valores numéricos extremos.
- Validación de parámetros vacíos y omitidos.
- Rechazo de caracteres especiales.
- Validación de formatos numéricos incorrectos.
- Tratamiento de espacios en blanco.
- Verificación de códigos HTTP y respuestas XML.

## 3. Entorno y herramientas

| Elemento | Descripción |
|---|---|
| Herramienta de testing | Postman |
| Tipo de API | SOAP |
| Versión del protocolo | SOAP 1.1 |
| Método HTTP | POST |
| Formato de intercambio | XML |
| Servicio | W3Schools Temperature Conversion |
| Operación | CelsiusToFahrenheit |

## 4. Resultados de ejecución

| Indicador | Resultado |
|---|---:|
| Casos ejecutados | 20 |
| Casos aprobados (PASS) | 20 |
| Casos fallidos (FAIL) | 0 |
| Porcentaje de aprobación | 100% |

Todos los escenarios evaluados finalizaron con el resultado esperado.

## 5. Principales hallazgos

Durante las pruebas se identificaron los siguientes comportamientos:

1. El servicio realizó correctamente las conversiones numéricas evaluadas.
2. Se aceptaron valores negativos y decimales.
3. Se procesaron correctamente valores extremos.
4. El servicio aceptó espacios alrededor de un número.
5. Se aceptó el uso de coma como separador decimal.
6. Los parámetros vacíos, omitidos y los formatos inválidos devolvieron un mensaje de error funcional.
7. Todas las solicitudes ejecutadas devolvieron HTTP 200 OK, incluso cuando el contenido de la respuesta indicaba un error funcional.

## 6. Conocimientos y habilidades aplicadas

Durante esta etapa se trabajó con:

- Consumo manual de servicios SOAP.
- Configuración de solicitudes HTTP POST.
- Configuración de headers.
- Uso de SOAPAction.
- Construcción y envío de mensajes XML.
- Interpretación de respuestas SOAP.
- Validación de códigos de estado HTTP.
- Diseño y ejecución de pruebas positivas y negativas.
- Análisis de resultados funcionales.

## 7. Limitaciones

Las pruebas se realizaron sobre un servicio público de demostración de W3Schools.

El alcance estuvo limitado a la operación `CelsiusToFahrenheit` y a las respuestas observadas durante la ejecución.

No se realizaron pruebas de carga, rendimiento, seguridad especializada ni validaciones de integración con sistemas bancarios reales.

## 8. Conclusión final

La etapa de Testing Manual SOAP se completó con 20 casos de prueba ejecutados y un 100% de resultados PASS.

Se verificó el comportamiento de la operación de conversión ante diferentes entradas válidas e inválidas, aplicando criterios de validación tanto sobre el estado HTTP como sobre el contenido XML de las respuestas.

Esta actividad permitió fortalecer conocimientos prácticos de testing de APIs SOAP con Postman y complementar las competencias desarrolladas previamente en testing de APIs REST.

**Estado final: ETAPA SOAP COMPLETADA.**

---

*Proyecto de portfolio QA – Banking API Testing.*