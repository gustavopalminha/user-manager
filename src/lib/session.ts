'use server';

import { cookies } from 'next/headers';
import { Session, SessionInput } from './session.type';

const SESSION_COOKIE = `${process.env.NEXT_PUBLIC_USER_SESSION_NAME}`;
const SESSION_HOURS = 60 * 60 * 2;

function encode(session: Session): string {
    return Buffer.from(JSON.stringify(session)).toString('base64');
}

function decode(data: string): Session | null {
    try {
        return JSON.parse(Buffer.from(data, 'base64').toString());
    } catch {
        return null;
    }
}

export async function create({ username, password }: SessionInput) {
    // Replace with real authentication logic
    if (!username || !password) {
        throw new Error('Username and password required');
    }
    // Simulate authentication success
    const sessionData: Session = { username, password, createdAt: Date.now(), state: 'inactive' };
    (await cookies()).set(SESSION_COOKIE, encode(sessionData), {
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        maxAge: SESSION_HOURS, // 1 day
    });
    return { success: true };
}

export async function activate({ username, password }: SessionInput) {
    // Replace with real authentication logic
    if (!username || !password) {
        throw new Error('Username and password required');
    }
    const session = await get();
    if (!session) {
        throw new Error('No active session found');
    }

    // Simulate authentication success
    const sessionData: Session = { ...session, state: 'active' };
    (await cookies()).set(SESSION_COOKIE, encode(sessionData), {
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        maxAge: session.createdAt,
    });
    return { success: true };
}

export async function get() {
    const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!cookie) return undefined;
    const session = decode(cookie);
    if (!session) return undefined;
    const maxAge = SESSION_HOURS * 1000; // in ms
    if (Date.now() - session.createdAt > maxAge) {
        return undefined;
    }
    return session;
}

export async function getDecoded() {
    const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!cookie) return undefined;
    return !cookie ? undefined : decode(cookie);
}

export async function invalidate() {
    (await cookies()).delete(SESSION_COOKIE);
    return { success: true };
}