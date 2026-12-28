
import { test, expect } from '@playwright/test';

test('AUTH-005 - Acceder al perfil con token vencido', async ({ request }) => {

  // Ampliar el tiempo máximo de ejecución de esta prueba
  test.setTimeout(90_000);

  // 1. Generar un token con duración de 1 minuto
  const login = await request.post('https://dummyjson.com/auth/login', {
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 1
    }
  });

  expect(login.status()).toBe(200);

  const datosLogin = await login.json();
  const accessToken = datosLogin.accessToken;

  // 2. Esperar a que expire el token
  await new Promise(resolve => setTimeout(resolve, 65_000));

  // 3. Intentar acceder al perfil con el token vencido
  const perfil = await request.get('https://dummyjson.com/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  // 4. Verificar que el servidor rechace el acceso
  expect(perfil.status()).toBe(401);

});
