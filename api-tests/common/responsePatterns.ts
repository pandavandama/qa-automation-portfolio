import { z } from 'zod';


export const loginSchema = z.object({

    id: z.number(),
    email: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    username: z.string(),
    gender: z.string(),
    image: z.string(),
    accessToken: z.string(),
    refreshToken: z.string(),
}).strict();

export const usersSchema = z.object({
    total: z.number(),
    skip: z.number(),
    limit: z.number(),
    users: z.array(z.object({
        id: z.number(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
    }))
}).strict();

export const errorSchema = z.object({
    message: z.string(),
}).strict();