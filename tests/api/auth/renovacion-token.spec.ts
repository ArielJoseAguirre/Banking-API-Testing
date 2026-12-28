
import { test, expect } from '@playwright/test';

test('AUTH-006 - Renovar token mediante refreshToken', async ({ request }) => {

  // 1. Realizar login para obtener los tokens
  const login = await request.post('https://dummyjson.com/auth/login', {
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 30
    }
  });

  expect(login.status()).toBe(200);

  const datosLogin = await login.json();

  const refreshToken = datosLogin.refreshToken;

  expect(refreshToken).toBeTruthy();

  // 2. Solicitar la renovación de los tokens
  const renovacion = await request.post('https://dummyjson.com/auth/refresh', {
    data: {
      refreshToken: refreshToken,
      expiresInMins: 30
    }
  });

  expect(renovacion.status()).toBe(200);

  const nuevosTokens = await renovacion.json();

  expect(nuevosTokens.accessToken).toBeTruthy();
  expect(nuevosTokens.refreshToken).toBeTruthy();

  // 3. Consultar el perfil con el nuevo accessToken
  const perfil = await request.get('https://dummyjson.com/auth/me', {
    headers: {
      Authorization: `Bearer ${nuevosTokens.accessToken}`
    }
  });

  expect(perfil.status()).toBe(200);

  const datosPerfil = await perfil.json();

  expect(datosPerfil.username).toBe('emilys');

});
