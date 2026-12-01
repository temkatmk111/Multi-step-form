"use server";

import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { file } from "zod";
import { RegistrationPayload } from "./schema/register.schema";
import { create } from "node:domain";

export const upLoudImage = async (file: File) => {
  const fileName = randomUUID();
  const result = await put(`upload-images/${fileName} `, file, {
    access: "private",
    contentType: file.type,
  });
  return result.pathname;
};
export const saveValues = async (values: RegistrationPayload) => {
  const newData = {
    id: randomUUID(),
    createAt: new Date().toISOString(),
    ...values,
  };

  await put(`users/${newData.id}.json `, JSON.stringify(newData), {
    access: "private",
    contentType: "application/json",
  });
};
