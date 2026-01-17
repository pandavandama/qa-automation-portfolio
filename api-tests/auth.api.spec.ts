import { test, expect } from '@playwright/test';
import { properties } from '../properties';
import { login, parse } from './common/methods';
import { errorSchema, loginSchema } from './common/responsePatterns';
const { LOGIN, PASSWORD } = properties;

test.describe('Auth API', () => {

    test('Auth login', async ({ request }) => {

        const response = await login(request, LOGIN, PASSWORD);
        let body = await response.json();

        expect(response.status()).toBe(200);
        expect(parse(loginSchema, body));
    });

    test('Auth login with wrong password', async ({ request }) => {

        const response = await login(request, LOGIN, "wrongpassword");
        let body = await response.json();

        console.log(body);

        expect(response.status()).toBe(400);
        expect(parse(errorSchema, body));
        expect(body).toEqual({
            message: 'Invalid credentials',
        });
    });

});