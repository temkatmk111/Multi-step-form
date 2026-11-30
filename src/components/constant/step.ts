import { User } from "lucide-react";
import { Lock } from "lucide-react";
import { Camera } from "lucide-react";
import { FieldPath } from "react-hook-form";

export const STEPS = [
  { label: "Personal info", Icon: User },
  { label: "Security", Icon: Lock },
  { label: "Profile", Icon: Camera },
] as const;

export const fields: Record<FormStep, FieldPath<RegistrationFieldProps>[]> = {
  0: ["firstName", "lastName", "email"],
  1: ["password", "confirmPassword"],
  2: ["phoneNumber", "dateOfBirth", "profileImage"],
};
export const copy = {
  0: {
    title: "Let's start with you.",
    description: "A few details to make this space your own.",
  },
  1: {
    title: "Keep it just yours.",
    description: "A strong password for everything that's ahead.",
  },
  2: {
    title: "Make yourself at home.",
    description: "The finishing touches. A little personality goes a long way.",
  },
};