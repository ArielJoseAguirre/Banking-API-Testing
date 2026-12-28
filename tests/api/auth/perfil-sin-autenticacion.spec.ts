
import { test, expect } from '@playwright/test';

test('AUTH-003 - Acceder al perfil sin autenticación', async ({ request }) => {

  // 1. Consultar el perfil sin enviar credenciales
  const respuesta = await request.get('https://dummyjson.com/auth/me');

  // 2. Validar que el servidor rechace el acceso
  expect(respuesta.status()).toBe(401);

});
