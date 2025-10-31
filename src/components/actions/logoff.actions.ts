"use server";

import { invalidate } from "@/lib/session";
import { redirect } from "next/navigation";
 
export async function doLogoff() {
    await invalidate();
    redirect('/');
}   