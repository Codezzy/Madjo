"use server";

import { z } from "zod";
import { INTERESTS } from "@/lib/interests";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  interest: z.enum(INTERESTS, { message: "Please choose what you're interested in." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    interest: formData.get("interest"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors and try again.",
      success: false,
    };
  }

  // Simulate sending an email or saving to a database
  console.log("New contact form submission:", validatedFields.data);

  return {
    message: "Thank you for your message! We will get back to you soon.",
    success: true,
  };
}
