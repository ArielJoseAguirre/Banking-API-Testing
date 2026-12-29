import { test, expect } from '@playwright/test';

test('SOAP-001 - Convertir 25 grados Celsius a Fahrenheit', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>25</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>77</CelsiusToFahrenheitResult>');
});
test('SOAP-002 - Rechazar un valor no numérico', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>abc</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-003 - Convertir cero grados Celsius a Fahrenheit', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>0</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>32</CelsiusToFahrenheitResult>');
});
test('SOAP-004 - Convertir temperatura negativa decimal', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>-12.5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>9.5</CelsiusToFahrenheitResult>');
});
test('SOAP-005 - Convertir temperatura decimal', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>36.5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>97.7</CelsiusToFahrenheitResult>');
});
test('SOAP-006 - Rechazar un campo Celsius vacío', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius></Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-007 - Rechazar formato numérico incorrecto', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>25.5.5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-008 - Rechazar caracteres especiales', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>@#$</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-009 - Convertir temperatura elevada', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>100</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>212</CelsiusToFahrenheitResult>');
});
test('SOAP-010 - Convertir temperatura negativa extrema', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>-999999</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>-1799966.2</CelsiusToFahrenheitResult>');
});
test('SOAP-011 - Rechazar parámetro Celsius omitido', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-012 - Rechazar espacios en blanco', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>   </Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>Error</CelsiusToFahrenheitResult>');
});
test('SOAP-013 - Validar decimal con coma', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>25,5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>77.9</CelsiusToFahrenheitResult>');
});
test('SOAP-014 - Validar decimal negativo con coma', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>-25,5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>-13.9</CelsiusToFahrenheitResult>');
});
test('SOAP-015 - Validar decimal positivo con signo', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>+25.5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>77.9</CelsiusToFahrenheitResult>');
});
test('SOAP-016 - Validar decimal con cero inicial', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>025.5</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>77.9</CelsiusToFahrenheitResult>');
});
test('SOAP-017 - Validar decimal con varios dígitos', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>25.5555</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>77.9999</CelsiusToFahrenheitResult>');
});
test('SOAP-018 - Validar decimal muy pequeño', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>0.001</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>32.0018</CelsiusToFahrenheitResult>');
});
test('SOAP-019 - Validar decimal negativo muy pequeño', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>-0.001</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>31.9982</CelsiusToFahrenheitResult>');
});
test('SOAP-020 - Validar cero absoluto', async ({ request }) => {
  const respuesta = await request.post(
    'https://www.w3schools.com/xml/tempconvert.asmx',
    {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'https://www.w3schools.com/xml/CelsiusToFahrenheit'
      },
      data: `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema"
        xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
            <Celsius>-273.15</Celsius>
          </CelsiusToFahrenheit>
        </soap:Body>
      </soap:Envelope>`
    }
  );

  const cuerpo = await respuesta.text();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo).toContain('<CelsiusToFahrenheitResult>-459.67</CelsiusToFahrenheitResult>');
});