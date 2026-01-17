import { APIResponse } from '@playwright/test';
import { properties } from '../../properties';

const { BASE_URL, LOGIN_ENDPOINT } = properties;

export async function login(request: any, LOGIN: string, PASSWORD: string) : Promise<APIResponse> {
    return await request.post(`${BASE_URL}${LOGIN_ENDPOINT}`, {
        data: {
            username: LOGIN,
            password: PASSWORD,
            expiresInMins: 60,
        },
    });
}

export async function parse(schema: any, json: any) : Promise<any> {
    return schema.parse(json);
}

