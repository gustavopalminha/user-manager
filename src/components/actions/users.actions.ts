"use server";

import { getInput, ReqResAPI } from "@/components/actions/users.types";
import { getDecoded } from "@/lib/session";

export async function get({page = 1, per_page = 5}: getInput) {
    const token = `Bearer ${await getDecoded()}`;

    const res = await fetch(`https://reqres.in/api/users?page=${page}&per_page=${per_page}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': `${process.env.REQRES_API_KEY}`,
            'Authorization': token
        },
    });

    if (!res.ok) {
        throw new Error('Failed to fetch users');
    }

    res.headers.append('Authorization', token);
    const data: ReqResAPI = await res.json();
    
    return data;
}