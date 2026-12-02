import { bearerTokenMatches, maskSensitiveColumns } from './security.ts';

function assert(value: boolean, message: string) {
  if (!value) throw new Error(message);
}

Deno.test('backup bearer token accepts only the identical configured value', () => {
  const expected = crypto.randomUUID();
  assert(bearerTokenMatches(`Bearer ${expected}`, expected), 'The exact token must be accepted');
  assert(!bearerTokenMatches(`Bearer ${crypto.randomUUID()}`, expected), 'A wrong token must be rejected');
  assert(!bearerTokenMatches(null, expected), 'A missing header must be rejected');
  assert(!bearerTokenMatches(expected, expected), 'A header without Bearer must be rejected');
  assert(!bearerTokenMatches('Bearer ', expected), 'An empty bearer token must be rejected');
});

Deno.test('backup export masks every sensitive column name', () => {
  const row = maskSensitiveColumns({
    id: 'row-1',
    display_name: 'Example',
    access_token: 'hidden',
    CLIENT_SECRET: 'hidden',
    password: 'hidden',
    api_key: 'hidden',
    apiKey: 'hidden',
    refresh_token: 'hidden',
    private_key: 'hidden',
    access_key: 'hidden',
    notes: 'unchanged',
  });

  assert(row.id === 'row-1', 'The row key must remain');
  assert(row.display_name === 'Example', 'Ordinary text must remain');
  assert(row.notes === 'unchanged', 'Ordinary columns must remain unchanged');
  for (const column of ['access_token', 'CLIENT_SECRET', 'password', 'api_key', 'apiKey', 'refresh_token', 'private_key', 'access_key']) {
    assert(row[column] === null, `${column} must be null`);
  }
});
