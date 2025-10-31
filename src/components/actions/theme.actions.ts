"use server";

import { cookies } from "next/headers";

const theme_cookie = 'portal_theme';

export async function set(theme: string) {
	(await cookies()).set(theme_cookie, theme, {
		path: "/",
		sameSite: "lax",
		httpOnly: false,
		secure: process.env.NODE_ENV === "production",
		maxAge: 60 * 60 * 24 * 365 // 1 year
	});
}

export async function get() {
	const cookieStore = await cookies();
	return cookieStore.get(theme_cookie)?.value;
}