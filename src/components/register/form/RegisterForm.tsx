"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Stepper } from "@/components/stepper /stepper";
import React, { useState, useEffect } from "react";
import { RegisterActions } from "./RegisterActions";
import { useForm } from "react-hook-form";
import { RegisterInput } from "./RegisterInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "../../../../schema/register.schema";
import { defaults, fields } from "@/components/constant";
import { saveDraft, loadDraft, deleteDraft } from "@/lib/local-storage";
import { MoveRight } from "lucide-react";
import { saveValues, upLoudImage } from "../../../lib/cloud.storage";

export const RegisterForm = () => {
  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const [step, setStep] = useState<FormStep | 3>(0);

  const submit = async (values: RegistrationValues) => {
    const uploadedImage = values.profileImage;

    const imagePathname = await upLoudImage(uploadedImage);
    console.log(imagePathname);
    // const { email, firstname, phoneNumber, lastname, dateOfBirth } = values;
    // await saveValues({
    //   email,
    //   firstname,
    //   phoneNumber,
    //   lastname,
    //   dateOfBirth,
    //   profileImage: imagePathname,
    // });

    // deleteDraft();
    // form.reset(defaults);

    // setStep(3);
  };

  const startOver = () => {
    setStep(0);
  };

  useEffect(() => {
    const savedValues = loadDraft();
    if (savedValues) {
      setStep(savedValues.step);
      form.reset({ ...defaults, ...savedValues.values });
    }
  }, []);

  const handleback = () => {
    const previousStep = step === 2 ? 1 : 0;
    setStep(previousStep);
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 3) return;
    if (step === 2) return form.handleSubmit(submit)(event);
    const valid = await form.trigger(fields[step], { shouldFocus: true });
    if (!valid) return;

    const nextStep = step === 0 ? 1 : 2;
    saveDraft(
      nextStep,
      form.getValues() as unknown as Parameters<typeof saveDraft>[1],
    );
    setStep(nextStep);
  };

  return (
    <Card className="relative w-full gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent p-6">
      <CardContent className="p-4  sm:p-6"></CardContent>
      <Stepper step={step + 1} />
      <form onSubmit={handleSubmit}>
        <RegisterInput step={step} form={form} />
        {step === 3 ? (
          <button
            type="button"
            onClick={startOver}
            className="m-auto flex bg-[#BE94FD] w-124 h-11 justify-center items-center rounded-lg  text-[14px] text-[#261432] gap-3 mt-6.5"
          >
            Start over
            <MoveRight className="w-5" />
          </button>
        ) : (
          <RegisterActions step={step} onBack={handleback} />
        )}
      </form>
    </Card>
  );
};
