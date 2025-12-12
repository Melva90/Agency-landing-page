"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  telegramOrWhatsapp: z.string().min(1, "Contact is required"),
  email: z.email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function submitContact(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    telegramOrWhatsapp: formData.get("telegramOrWhatsapp"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid form input",
    };
  }

  try {
    const contact = await prisma.contact.create({
      data: parsed.data,
    });

    return {
      success: true,
      message: "Contact submitted successfully!",
      contact,
    };
  } catch (err) {
    console.error("❌ Contact insert error:", err);
    return { success: false, message: "Something went wrong on our end." };
  }
}
