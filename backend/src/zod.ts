import z, { regex } from 'zod';
import { contentTypes } from './config.js';

export const signUp = z.object({
    username: z.string()
        .min(3, "Username must be between 3 and 10 characters")
        .max(10, "Username must be between 3 and 10 characters"),
    password: z.string()
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,20}$/,
            "Password must be 8-20 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character"
        )
})

export const signIn = z.object({
    username: z.string(),
    password: z.string()
})

export const createContent = z.object({
    title: z.string(),
    link: z.string(),
    type: z.enum(contentTypes),
    tags: z.array(z.string())
})

export const deleteContent = z.object({
    contentId: z.string()
})

export const shareBrain = z.object({
    share: z.boolean()
})

export const getSharedBrain = z.object({
    shareHash: z.string()
})

export const TokenPayload = z.object({
    userId: z.string()
})

export const UserId = z.string()