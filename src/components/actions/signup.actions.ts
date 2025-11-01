"use server";

import { create } from "@/lib/session";
import { SignupOutputSchemaType, signupSchema } from "@/components/actions/signup.types";
 
export async function doSignup(initialState: SignupOutputSchemaType, formData: FormData) {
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
  } catch {
    return {
      error: 'Failed to create user session',
    }
  }

  return { success: 'Signup successfull.'};
}
