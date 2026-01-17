import { test, expect } from '@playwright/test';
import { usersSchema } from './common/responsePatterns';
import { parse } from './common/methods';

test.describe('Users API', () => {

    test('GET list of users', async ({ request }) => {

        const response = await request.get('https://dummyjson.com/users');

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(parse(usersSchema, body));

    });

});