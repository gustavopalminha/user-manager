"use server";

import { getInput, ReqResAPI } from "./users.types";

const API_KEY = 'reqres-free-v1';

export async function get({page = 1, per_page = 5}: getInput) {
    const res = await fetch(`https://reqres.in/api/users?page=${page}&per_page=${per_page}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': API_KEY,
        },
    });

    if (!res.ok) {
        throw new Error('Failed to fetch users');
    }

    const data: ReqResAPI = await res.json();
    return data;
}