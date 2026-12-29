import { test, expect } from '@playwright/test';

test('AUTH-001 - Login exitoso y obtención de tokens', async ({ request }) => {
  const respuesta = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30
      }
    }
  );

  const cuerpo = await respuesta.json();

  expect(respuesta.status()).toBe(200);
  expect(cuerpo.id).toBeTruthy();
  expect(cuerpo.username).toBe('emilys');
  expect(cuerpo.accessToken).toBeTruthy();
  expect(cuerpo.refreshToken).toBeTruthy();
});
test('AUTH-002 - Acceso con token válido', async ({ request }) => {
  const login = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30
      }
    }
  );

  const datosLogin = await login.json();

  const respuesta = await request.get(
    'https://dummyjson.com/auth/me',
    {
      headers: {
        Authorization: `Bearer ${datosLogin.accessToken}`
      }
    }
  );

  const usuario = await respuesta.json();

  expect(respuesta.status()).toBe(200);
  expect(usuario.username).toBe('emilys');
  expect(usuario.id).toBe(datosLogin.id);
});
test('AUTH-003 - Rechazar acceso sin token', async ({ request }) => {
  const respuesta = await request.get(
    'https://dummyjson.com/auth/me'
  );

  expect(respuesta.status()).toBe(401);
});
test('AUTH-004 - Rechazar token inválido', async ({ request }) => {
  const respuesta = await request.get(
    'https://dummyjson.com/auth/me',
    {
      headers: {
        Authorization: 'Bearer token_invalido_12345'
      }
    }
  );

  expect(respuesta.status()).toBe(401);
});
test('AUTH-005 - Rechazar token vencido', async ({ request }) => {
  test.setTimeout(90_000);

  const login = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 1
      }
    }
  );

  const datosLogin = await login.json();

  expect(login.status()).toBe(200);
  expect(datosLogin.accessToken).toBeTruthy();

  // Esperar hasta que expire el token.
  await new Promise(resolve => setTimeout(resolve, 65_000));

  const respuesta = await request.get(
    'https://dummyjson.com/auth/me',
    {
      headers: {
        Authorization: `Bearer ${datosLogin.accessToken}`
      }
    }
  );

  expect(respuesta.status()).toBe(401);
});
test('AUTH-006 - Renovar token mediante refreshToken', async ({ request }) => {
  const login = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30
      }
    }
  );

  const datosLogin = await login.json();

  expect(login.status()).toBe(200);
  expect(datosLogin.refreshToken).toBeTruthy();

  const renovacion = await request.post(
    'https://dummyjson.com/auth/refresh',
    {
      data: {
        refreshToken: datosLogin.refreshToken,
        expiresInMins: 30
      }
    }
  );

  const nuevosTokens = await renovacion.json();

  expect(renovacion.status()).toBe(200);
  expect(nuevosTokens.accessToken).toBeTruthy();
  expect(nuevosTokens.refreshToken).toBeTruthy();
});