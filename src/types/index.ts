// generic error response shape used in hooks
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
  // adjust to match your backend: id/createdAt/message/etc.
  success: boolean;
  message: string;
  id?: string;         // optional created resource id
  createdAt?: string;  // optional timestamp
};
