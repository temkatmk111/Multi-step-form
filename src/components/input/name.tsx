"use client";

import React from "react";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { useController } from "react-hook-form";
import { Input } from "../ui/input";
import { User } from "lucide-react";

export const Name = ({ control, name }: RegistrationFieldProps) => {
  const { field, fieldState } = useController({ control, name });
  const isFirstname = field.name === "firstname";
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2 " : "gap-2 "}>
      <FieldLabel
        className="text-[13px] text-[#FAF5FF] font-bold"
        htmlFor={field.name}
      >
        {isFirstname ? "First name" : "Last name"}
      </FieldLabel>

      <div className=" relative h-11 w-[50%]">
        <User className="size-4 shrink-0 absolute left-2  top-3.5  " />

        <Input
          className="bg-[#34253F] h-11  border border-[#CAD5E2] rounded-lg pl-7"
          id="field.name"
          {...field}
          autoComplete="off"
          placeholder={isFirstname ? "e.g. Alex" : "e.g. Morgan"}
          aria-invalid={fieldState.invalid}
        />
      </div>
      <FieldError id={`${field.name}-error`}>
        
        {fieldState.error?.message}
      </FieldError>
    </Field>
  );
};
