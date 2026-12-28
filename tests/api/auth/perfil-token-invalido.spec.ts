
import { test, expect } from '@playwright/test';

test('AUTH-004 - Acceder al perfil con token inválido', async ({ request }) => {

  // 1. Enviar una solicitud con un token manipulado
  const respuesta = await request.get('https://dummyjson.com/auth/me', {
    headers: {
      Authorization: 'Bearer token_invalido_12345'
    }
  });

  // 2. Validar el rechazo de la autenticación
  expect(respuesta.status()).toBe(401);

});
