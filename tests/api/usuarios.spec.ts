import { test, expect } from '@playwright/test';

test('API-001 - Consultar listado de usuarios', async ({ request }) => {
  const respuesta = await request.get('/users');

  expect(respuesta.status()).toBe(200);

  const usuarios = await respuesta.json();

  expect(Array.isArray(usuarios)).toBe(true);
  expect(usuarios.length).toBeGreaterThan(0);

  expect(usuarios[0]).toHaveProperty('id');
  expect(usuarios[0]).toHaveProperty('name');
  expect(usuarios[0]).toHaveProperty('username');
  expect(usuarios[0]).toHaveProperty('email');
  expect(typeof usuarios[0].id).toBe('number');
  expect(typeof usuarios[0].name).toBe('string');
  expect(typeof usuarios[0].username).toBe('string');
  expect(typeof usuarios[0].email).toBe('string');
  // Validar objeto address
  expect(usuarios[0].address).toBeDefined();
  expect(usuarios[0].address.city).toBe('Gwenborough');
  expect(typeof usuarios[0].address.street).toBe('string');

// Validar objeto company
  expect(usuarios[0].company).toBeDefined();
  expect(usuarios[0].company.name).toBe('Romaguera-Crona');
  expect(typeof usuarios[0].company.catchPhrase).toBe('string');
});
test('API-002 - Consultar un usuario por ID', async ({ request }) => {
  const respuesta = await request.get('/users/1');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario.id).toBe(1);
  expect(usuario.name).toBe('Leanne Graham');
  expect(usuario.username).toBe('Bret');
  expect(usuario.email).toBe('Sincere@april.biz');
});
test('API-003 - Consultar un usuario inexistente', async ({ request }) => {
  const respuesta = await request.get('/users/999');

  expect(respuesta.status()).toBe(404);
});
test('API-004 - Consultar usuario con ID inválido', async ({ request }) => {
  const respuesta = await request.get('/users/abc');

  expect(respuesta.status()).toBe(404);
});
test('API-005 - Validar estructura de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/2');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario).toMatchObject({
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
  });
});
test('API-006 - Validar teléfono de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/1');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario.phone).toBeDefined();
  expect(typeof usuario.phone).toBe('string');
  expect(usuario.phone.length).toBeGreaterThan(0);
});
test('API-007 - Validar coordenadas geográficas de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/1');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario.address.geo).toBeDefined();
  expect(typeof usuario.address.geo.lat).toBe('string');
  expect(typeof usuario.address.geo.lng).toBe('string');
});
test('API-008 - Crear un nuevo usuario', async ({ request }) => {
  const respuesta = await request.post('/users', {
    data: {
      name: 'Ariel Aguirre',
      username: 'arielqa',
      email: 'arielqa@test.com',
    },
  });

  expect(respuesta.status()).toBe(201);

  const usuarioCreado = await respuesta.json();

  expect(usuarioCreado.name).toBe('Ariel Aguirre');
  expect(usuarioCreado.username).toBe('arielqa');
  expect(usuarioCreado.email).toBe('arielqa@test.com');
  expect(usuarioCreado.id).toBeDefined();
});
test('API-009 - Validar Content-Type de una creación', async ({ request }) => {
  const respuesta = await request.post('/users', {
    data: {
      name: 'Usuario QA',
      username: 'usuarioqa',
      email: 'qa@test.com',
    },
  });

  expect(respuesta.status()).toBe(201);

  const contentType = respuesta.headers()['content-type'];

  expect(contentType).toContain('application/json');
});
test('API-010 - Actualizar un usuario', async ({ request }) => {
  const respuesta = await request.put('/users/1', {
    data: {
      id: 1,
      name: 'Ariel Aguirre',
      username: 'arielqa',
      email: 'arielqa@test.com',
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarioActualizado = await respuesta.json();

  expect(usuarioActualizado.id).toBe(1);
  expect(usuarioActualizado.name).toBe('Ariel Aguirre');
  expect(usuarioActualizado.username).toBe('arielqa');
  expect(usuarioActualizado.email).toBe('arielqa@test.com');
});
test('API-011 - Actualizar parcialmente un usuario', async ({ request }) => {
  const respuesta = await request.patch('/users/1', {
    data: {
      name: 'Ariel Aguirre QA',
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarioActualizado = await respuesta.json();

  expect(usuarioActualizado.id).toBe(1);
  expect(usuarioActualizado.name).toBe('Ariel Aguirre QA');
});
test('API-012 - Eliminar un usuario', async ({ request }) => {
  const respuesta = await request.delete('/users/1');

  expect(respuesta.status()).toBe(200);

  const resultado = await respuesta.json();

  expect(resultado).toEqual({});
});
test('API-013 - Consultar usuarios mediante Query Parameters', async ({ request }) => {
  const respuesta = await request.get('/users', {
    params: {
      id: 1,
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarios = await respuesta.json();

  expect(usuarios).toHaveLength(1);
  expect(usuarios[0].id).toBe(1);
});
test('API-014 - Consultar usuarios con múltiples Query Parameters', async ({ request }) => {
  const respuesta = await request.get('/users', {
    params: {
      id: 1,
      username: 'Bret',
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarios = await respuesta.json();

  expect(usuarios).toHaveLength(1);
  expect(usuarios[0].id).toBe(1);
  expect(usuarios[0].username).toBe('Bret');
});
test('API-015 - Consultar usuario mediante Path Parameter', async ({ request }) => {
  const idUsuario = 3;

  const respuesta = await request.get(`/users/${idUsuario}`);

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario.id).toBe(idUsuario);
  expect(usuario.name).toBe('Clementine Bauch');
});
test('API-016 - Consultar álbumes de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/1/albums');

  expect(respuesta.status()).toBe(200);

  const albumes = await respuesta.json();

  expect(Array.isArray(albumes)).toBe(true);
  expect(albumes.length).toBeGreaterThan(0);

  expect(albumes[0].userId).toBe(1);
  expect(albumes[0]).toHaveProperty('id');
  expect(albumes[0]).toHaveProperty('title');
});
test('API-017 - Consultar publicaciones de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/1/posts');

  expect(respuesta.status()).toBe(200);

  const publicaciones = await respuesta.json();

  expect(Array.isArray(publicaciones)).toBe(true);
  expect(publicaciones.length).toBeGreaterThan(0);

  expect(publicaciones[0].userId).toBe(1);
  expect(publicaciones[0]).toHaveProperty('id');
  expect(publicaciones[0]).toHaveProperty('title');
  expect(publicaciones[0]).toHaveProperty('body');
});
test('API-018 - Consultar comentarios de una publicación', async ({ request }) => {
  const respuesta = await request.get('/posts/1/comments');

  expect(respuesta.status()).toBe(200);

  const comentarios = await respuesta.json();

  expect(Array.isArray(comentarios)).toBe(true);
  expect(comentarios.length).toBeGreaterThan(0);

  expect(comentarios[0].postId).toBe(1);
  expect(comentarios[0]).toHaveProperty('id');
  expect(comentarios[0]).toHaveProperty('name');
  expect(comentarios[0]).toHaveProperty('email');
  expect(comentarios[0]).toHaveProperty('body');
});
test('API-019 - Validar que todos los comentarios pertenezcan a una publicación', async ({ request }) => {
  const respuesta = await request.get('/posts/1/comments');

  expect(respuesta.status()).toBe(200);

  const comentarios = await respuesta.json();

  expect(comentarios.length).toBeGreaterThan(0);

  const todosPertenecen = comentarios.every(
    (comentario: { postId: number }) => comentario.postId === 1
  );

  expect(todosPertenecen).toBe(true);
});
test('API-020 - Validar cantidad de comentarios de una publicación', async ({ request }) => {
  const respuesta = await request.get('/posts/1/comments');

  expect(respuesta.status()).toBe(200);

  const comentarios = await respuesta.json();

  expect(comentarios).toHaveLength(5);
});
test('API-021 - Consultar comentarios de una publicación inexistente', async ({ request }) => {
  const respuesta = await request.get('/posts/999/comments');

  expect(respuesta.status()).toBe(200);

  const comentarios = await respuesta.json();

  expect(comentarios).toEqual([]);
  expect(comentarios).toHaveLength(0);
});
test('API-022 - Filtrar publicaciones por usuario', async ({ request }) => {
  const respuesta = await request.get('/posts', {
    params: {
      userId: 1,
    },
  });

  expect(respuesta.status()).toBe(200);

  const publicaciones = await respuesta.json();

  expect(publicaciones.length).toBeGreaterThan(0);

  const todasDelUsuario = publicaciones.every(
    (publicacion: { userId: number }) => publicacion.userId === 1
  );

  expect(todasDelUsuario).toBe(true);
});
test('API-023 - Buscar usuario por email', async ({ request }) => {
  const respuesta = await request.get('/users', {
    params: {
      email: 'Sincere@april.biz',
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarios = await respuesta.json();

  expect(usuarios).toHaveLength(1);
  expect(usuarios[0].email).toBe('Sincere@april.biz');
  expect(usuarios[0].id).toBe(1);
});
test('API-024 - Validar información de la empresa de un usuario', async ({ request }) => {
  const respuesta = await request.get('/users/1');

  expect(respuesta.status()).toBe(200);

  const usuario = await respuesta.json();

  expect(usuario.company).toBeDefined();
  expect(usuario.company.name).toBe('Romaguera-Crona');
  expect(usuario.company.catchPhrase).toBeDefined();
  expect(usuario.company.bs).toBeDefined();

  expect(typeof usuario.company.name).toBe('string');
  expect(typeof usuario.company.catchPhrase).toBe('string');
  expect(typeof usuario.company.bs).toBe('string');
});
test('API-025 - Consultar una publicación por ID', async ({ request }) => {
  const respuesta = await request.get('/posts/1');

  expect(respuesta.status()).toBe(200);

  const publicacion = await respuesta.json();

  expect(publicacion.id).toBe(1);
  expect(publicacion.userId).toBe(1);
  expect(publicacion.title).toBeDefined();
  expect(publicacion.body).toBeDefined();

  expect(typeof publicacion.title).toBe('string');
  expect(typeof publicacion.body).toBe('string');
});
test('API-026 - Buscar comentarios por email', async ({ request }) => {
  const respuesta = await request.get('/comments', {
    params: {
      email: 'Eliseo@gardner.biz',
    },
  });

  expect(respuesta.status()).toBe(200);

  const comentarios = await respuesta.json();

  expect(comentarios.length).toBeGreaterThan(0);

  const todosDelEmail = comentarios.every(
    (comentario: { email: string }) =>
      comentario.email === 'Eliseo@gardner.biz'
  );

  expect(todosDelEmail).toBe(true);
});
test('API-027 - Validar respuesta ante un parámetro de consulta inexistente', async ({ request }) => {
  const respuesta = await request.get('/users', {
    params: {
      parametroInexistente: 'valor',
    },
  });

  expect(respuesta.status()).toBe(200);

  const usuarios = await respuesta.json();

  expect(Array.isArray(usuarios)).toBe(true);
  expect(usuarios.length).toBe(10);
});