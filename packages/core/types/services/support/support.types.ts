export interface PostContactUsDataInputs {
  email: string;
  subject: string;
  phone: string;
  "g-recaptcha-response": string;
  description: string;
}

export interface PostContactUsData {
  status: boolean;
  message: string;
  errors: string[];
}
