import React from "react";
import { redirect } from "next/navigation";
import { get } from "@/lib/session";
import Body from "./_component/body";

export default async function AuthPage() {
    const session = await get();

    if (!session) {
        redirect("/");
    }
    
    return (
        <Body />
    );
}