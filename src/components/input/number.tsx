"use client";
import { useController } from "react-hook-form";
import { Field, FieldLabel, FieldError } from "../ui/field";
import { Input } from "../ui/input";
import { Phone } from "lucide-react";

export const Number = ({ control, name }: RegistrationFieldProps) => {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2 " : "gap-2 "}>
      <FieldLabel
        className="text-[13px]  font-bold"
        htmlFor={field.name}
      >
        Phone number
      </FieldLabel>
      <div className="relative flex items-center">
        <Phone className=" pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
        <input
          id={field.name}
          type="tel"
          {...field}
          autoComplete="off"
          placeholder="99118811"
          aria-invalid={fieldState.invalid}
          className="h-11 w-full rounded-md border bg-[#34253F] pl-9.5 pr-3.5"
        />
      </div>
      <FieldError id={`${field.name}-error`}>
        {" "}
        {fieldState.error?.message}
      </FieldError>
    </Field>
  );
};
