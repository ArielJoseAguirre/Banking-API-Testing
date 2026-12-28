
import { test, expect } from '@playwright/test';

test('AUTH-001 - Login con credenciales válidas', async ({ request }) => {

  const respuesta = await request.post('https://dummyjson.com/auth/login', {
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 30
    }
  });

  expect(respuesta.status()).toBe(200);

  const datos = await respuesta.json();

  expect(datos).toHaveProperty('accessToken');
  expect(datos).toHaveProperty('refreshToken');
  expect(datos).toHaveProperty('id');
  expect(datos).toHaveProperty('username');

  expect(datos.username).toBe('emilys');

});
