export interface Field {
  type: string; // text, email, select, checkbox, radio, textarea, file
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface Form {
  _id?: string;
  title: string;
  description?: string;
  thankYouMessage?: string;
  fields: Field[];
  status?: "draft" | "published";
  createdAt?: string;
}
