
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import usuarioSchema from '../../schemas/usuario.schema.json' with { type: 'json' };

const ajv = new Ajv();
const validarUsuario = ajv.compile(usuarioSchema);

test('SCHEMA-001 - Validar estructura JSON de un usuario', async ({ request }) => {
  const respuesta = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  const resultado = validarUsuario(usuario);

  expect(
    resultado,
    JSON.stringify(validarUsuario.errors, null, 2)
  ).toBe(true);
});
test('SCHEMA-002 - Validar estructura JSON de otro usuario', async ({ request }) => {
  const respuesta = await request.get('https://jsonplaceholder.typicode.com/users/2');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  const resultado = validarUsuario(usuario);

  expect(
    resultado,
    JSON.stringify(validarUsuario.errors, null, 2)
  ).toBe(true);
});
test('SCHEMA-003 - Rechazar usuario sin campo obligatorio', () => {
  const usuarioInvalido = {
    id: 1,
    name: 'Usuario de prueba',
    username: 'testuser',
    email: 'test@test.com',
    address: {},
    phone: '123456',
    website: 'test.com'
  };

  const resultado = validarUsuario(usuarioInvalido);

  expect(resultado).toBe(false);
  expect(validarUsuario.errors).not.toBeNull();
});
test('SCHEMA-004 - Rechazar usuario con ID de tipo incorrecto', () => {
  const usuarioInvalido = {
    id: '1',
    name: 'Usuario de prueba',
    username: 'testuser',
    email: 'test@test.com',
    address: {},
    phone: '123456',
    website: 'test.com',
    company: {}
  };

  const resultado = validarUsuario(usuarioInvalido);

  expect(resultado).toBe(false);
  expect(validarUsuario.errors).not.toBeNull();
});
test('SCHEMA-005 - Rechazar propiedades adicionales', () => {
  const usuarioInvalido = {
    id: 1,
    name: 'Usuario de prueba',
    username: 'testuser',
    email: 'test@test.com',
    address: {},
    phone: '123456',
    website: 'test.com',
    company: {},
    password: '123456'
  };

  const resultado = validarUsuario(usuarioInvalido);

  expect(resultado).toBe(false);
  expect(validarUsuario.errors).not.toBeNull();
});
