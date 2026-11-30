"use client";
import React from "react";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { useController } from "react-hook-form";
import { Mail } from "lucide-react";
import { Input } from "../ui/input";

export const Email = ({ control, name }: RegistrationFieldProps) => {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2 " : "gap-2 "}>
      <FieldLabel
        className="text-[13px] text-[#FAF5FF] font-bold"
        htmlFor={field.name}
      >
        Email address
      </FieldLabel>

      <div className="h-11 w-full">
        <Mail className=" pointer-events-none absolute left-8 h-11 w-4 text-muted-foreground" />
        <Input
          className="bg-[#34253F] h-11 w-full  border border-[#CAD5E2] rounded-lg pl-8"
          id="field.name"
          {...field}
          autoComplete="off"
          placeholder="you@example.com"
          aria-invalid={fieldState.invalid}
        />
      </div>

      <FieldError id={`${field.name}-error`}>
        {" "}
        {fieldState.error?.message}
      </FieldError>
    </Field>
  );
};
