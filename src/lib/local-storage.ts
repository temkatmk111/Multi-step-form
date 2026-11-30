import { json } from "zod";
import { draft } from "../../schema/draft.schema";
const STORAGE_KEY = "draft";

export const loadDraft = () => {
  const values = localStorage.getItem(STORAGE_KEY);
  if (!values) return null;
  
  const parse = draft.parse(JSON.parse(values));
  return parse;
};

export const saveDraft = (step: number, values: RegistrationFieldProps) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, values }));
};

export const deleteDraft = () => {
  localStorage.removeItem(STORAGE_KEY)
};
