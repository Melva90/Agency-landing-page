// pages/api/contact.ts
import { NextApiRequest, NextApiResponse } from 'next';
import * as z from 'zod'; 

// --- SCHEMA DEFINITION (Zod Validation) ---
const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  telegramOrWhatsapp: z.string().min(3, "Contact must be a valid ID or number."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

// Mock Storage (Replace with Prisma/Mongoose/etc. for real persistence)
const contactsStore: z.infer<typeof ContactSchema>[] = [];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const rawPayload = req.body;

    // 1. Validate the incoming data
    const validationResult = ContactSchema.safeParse(rawPayload);

    if (!validationResult.success) {
      // Return 400 Bad Request with Zod's flattened error structure
      return res.status(400).json({ 
        error: validationResult.error.flatten(),
        message: "Validation failed on the server."
      });
    }

    const validatedPayload = validationResult.data;

    // 2. Persist the data (Mocked)
    contactsStore.push(validatedPayload); 
    console.log("New Contact Submission:", validatedPayload);
    
    // 3. Success response
    return res.status(201).json({ 
        message: 'Contact created successfully', 
        submissionId: contactsStore.length,
    });

  } catch (error) {
    console.error("API processing error:", error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}