
import { test, expect } from '@playwright/test';

test('AUTH-002 - Consultar perfil con token válido', async ({ request }) => {

  // 1. Obtener un token mediante login
  const login = await request.post('https://dummyjson.com/auth/login', {
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 30
    }
  });

  expect(login.status()).toBe(200);

  const datosLogin = await login.json();
  const accessToken = datosLogin.accessToken;

  // 2. Consultar el perfil utilizando el token
  const perfil = await request.get('https://dummyjson.com/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  // 3. Validar la respuesta
  expect(perfil.status()).toBe(200);

  const datosPerfil = await perfil.json();

  expect(datosPerfil).toHaveProperty('id');
  expect(datosPerfil).toHaveProperty('username');
  expect(datosPerfil.username).toBe('emilys');

});
