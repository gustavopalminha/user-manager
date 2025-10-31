"use server";

import { create } from "@/lib/session";
import { signupSchema } from "./signup.types";
import { revalidatePath } from "next/cache";
 
export async function doSignup(initialState: any, formData: FormData) {
  const formValues = Object.fromEntries(formData.entries());
  const validatedFields = signupSchema.safeParse(formValues);
  
  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.issues.map(e => e.message).join(", ");;
    return {
      error: errorMessages,
    }
  }
  
  const { username, password } = validatedFields.data;

  try {
    await create({ username, password });
  } catch (err: any) {
    return {
      error: "Failed to create user session",
    }
  }

  return { success: "Signup successfull. Please login." };
}
