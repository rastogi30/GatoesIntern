import axios from "axios";
import type { Form } from "../utils/types";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
});

// Forms
export const getForms = () => API.get<Form[]>("/forms");
export const getForm = (id: string) => API.get<Form>(`/forms/${id}`);
export const createForm = (form: Form) => API.post("/forms", form);
export const updateForm = (id: string, form: Form) => API.put(`/forms/${id}`, form);
export const deleteForm = (id: string) => API.delete(`/forms/${id}`);

// Submissions
export const submitForm = (id: string, responses: any) =>
  API.post(`/forms/${id}/submissions`, responses);

export const getSubmissions = (id: string) =>
  API.get(`/forms/${id}/submissions`);
