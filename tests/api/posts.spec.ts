import { test, expect } from '@playwright/test';

type Post = { userId: number; id: number; title: string; body: string };

// Minimal runtime schema check: types and required fields, not only the status code
function expectPostShape(p: unknown): asserts p is Post {
  expect(p).toEqual(
    expect.objectContaining({
      userId: expect.any(Number),
      id: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    }),
  );
}

test.describe('Posts API', () => {
  test('GET /posts returns 100 well-formed posts @smoke', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/json');
    const posts: unknown[] = await res.json();
    expect(posts).toHaveLength(100);
    posts.forEach(expectPostShape);
    expect(new Set((posts as Post[]).map((p) => p.id)).size).toBe(100); // ids are unique
  });

  test('GET /posts/1 returns the requested post', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.ok()).toBeTruthy();
    const post = await res.json();
    expectPostShape(post);
    expect(post.id).toBe(1);
    expect(post.title.length).toBeGreaterThan(0);
  });

  test('filter by userId only returns that user', async ({ request }) => {
    const res = await request.get('/posts', { params: { userId: 3 } });
    const posts: Post[] = await res.json();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((p) => p.userId === 3)).toBe(true);
  });

  test('POST /posts echoes the created resource', async ({ request }) => {
    const payload = { title: 'SDET framework', body: 'created by Playwright', userId: 7 };
    const res = await request.post('/posts', { data: payload });
    expect(res.status()).toBe(201);
    const created = await res.json();
    expect(created).toMatchObject(payload);
    expect(created.id).toEqual(expect.any(Number));
  });

  test('PATCH /posts/1 updates only the sent field', async ({ request }) => {
    const res = await request.patch('/posts/1', { data: { title: 'patched' } });
    expect(res.status()).toBe(200);
    const updated = await res.json();
    expect(updated.title).toBe('patched');
    expect(updated.body).toEqual(expect.any(String));
  });

  test('unknown post returns 404 with an empty body', async ({ request }) => {
    const res = await request.get('/posts/99999');
    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({});
  });

  test('response time stays under 2 seconds', async ({ request }) => {
    const start = Date.now();
    await request.get('/users');
    expect(Date.now() - start).toBeLessThan(2_000);
  });
});
