export type ErrorResponse = {
  message: string;
  status?: number;
  errors?: Record<string, string[] | string> | null;
};

export type ContactRequest = {
  name: string;
  telegramOrWhatsapp?: string | null;
  email: string;
  message: string;
};

export type ContactResponse = {
  success: boolean;
  message: string;
  id?: string;         
  createdAt?: string;
};
