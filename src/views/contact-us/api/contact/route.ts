import { NextApiRequest, NextApiResponse } from 'next';
import * as z from 'zod'; 

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  telegramOrWhatsapp: z.string().min(3, "Contact must be a valid ID or number."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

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

    const validationResult = ContactSchema.safeParse(rawPayload);

    if (!validationResult.success) {
      return res.status(400).json({ 
        error: validationResult.error.flatten(),
        message: "Validation failed on the server."
      });
    }

    const validatedPayload = validationResult.data;

    contactsStore.push(validatedPayload); 
    console.log("New Contact Submission:", validatedPayload);
    
    return res.status(201).json({ 
        message: 'Contact created successfully', 
        submissionId: contactsStore.length,
    });

  } catch (error) {
    console.error("API processing error:", error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}