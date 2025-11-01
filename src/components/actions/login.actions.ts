"use server";

import { activate, get } from "@/lib/session";
import { LoginOutputSchemaType, loginSchema } from "@/components/actions/login.types";
import { redirect } from "next/navigation";
 
export async function doLogin(initialState: LoginOutputSchemaType, formData: FormData) {
    const formValues = Object.fromEntries(formData.entries());
    const validatedFields = loginSchema.safeParse(formValues);

    if (!validatedFields.success) {
        const errorMessages = validatedFields.error.issues.map(e => e.message).join(", ");;
        return {
            error: errorMessages,
        }
    }

    const { username, password } = validatedFields.data;

    const session = await get();
    if (session && session?.username === username && session?.password === password) {
        const result = await activate({ username, password });
        if (!result.success) {
            return {
                error: "Failed to update session status",
            }
        }
        redirect('/management');
    } else {
        return {
            error: "Invalid username or password." 
        };
    }
}