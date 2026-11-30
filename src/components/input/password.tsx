import React, { useState } from "react";
import { useController } from "react-hook-form";
import { Field, FieldLabel, FieldError } from "../ui/field";
import { Eye, EyeClosed, Lock } from "lucide-react";
import { Input } from "../ui/input";

export const Password = ({ control, name }: RegistrationFieldProps) => {
  const { field, fieldState } = useController({ control, name });
  const isFirstname = field.name === "password";
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);


  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2 " : "gap-2 "}>
      <FieldLabel
        className="text-[13px] text-[#FAF5FF] font-bold mt-3"
        htmlFor={field.name}
      >
        {isFirstname ? "Password" : "Confirm password"}
      </FieldLabel>
      <div className="h-11 relative w-full">
        <Lock className=" pointer-events-none absolute left-2 h-11 w-4 text-muted-foreground" />
        <Input
          className="bg-[ flex #34253F] h-11 w-full  border border-[#CAD5E2] rounded-lg pl-7"
          id={field.name}
          type={isPasswordVisible ? "text" : "password"}
          {...field}
          autoComplete="off"
          placeholder={
            isFirstname ? "Create strong password" : "Comfirm password "
          }
          aria-invalid={fieldState.invalid}
        />
         <button
          type="button"
          onClick={() => setIsPasswordVisible((visible) => !visible)}
          className="absolute right-2 top-0 z-10 flex h-11 w-8 items-center justify-center"
          aria-label={isPasswordVisible ? "Hide password" : "Show password"}
        >
          {isPasswordVisible ? (
            <Eye className="pointer-events-none h-4 w-4 text-muted-foreground" />
          ) : (
            <EyeClosed className="pointer-events-none h-4 w-4 text-muted-foreground" />
          )}
        </button>
      </div>

      <FieldError id={`${field.name}-error`}>
        {fieldState.error?.message}
      </FieldError>
    </Field>
  );
};
